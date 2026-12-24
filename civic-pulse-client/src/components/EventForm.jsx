"use client";

import { useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FaUpload } from "react-icons/fa6";
import { api } from "@/lib/api";
import { EVENT_TYPES } from "@/lib/constants";
import { validateEvent, isValidUrl } from "@/lib/validators";
import { toLocalInput } from "@/lib/format";
import { Field } from "./Field";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ACCEPTED_IMAGE_EXTENSION = /\.(jpe?g|png|webp)$/i;

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.startsWith("data:") ? result.slice(result.indexOf(",") + 1) : result);
    };
    reader.onerror = () => reject(new Error("Could not read the selected image. Please try again."));
    reader.readAsDataURL(file);
  });
}

export default function EventForm({ initial, onSubmit, submitLabel, allowImageUpload = false }) {
  const [values, setValues] = useState({
    title: initial?.title || "",
    description: initial?.description || "",
    eventType: initial?.eventType || "",
    thumbnail: initial?.thumbnail || "",
    location: initial?.location || "",
    eventDate: initial?.eventDate ? toLocalInput(initial.eventDate) : "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const minDate = useMemo(() => toLocalInput(new Date()), []);

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const handleImageSelect = async (e) => {
    const file = e.target.files?.[0];
    // Reset so selecting the same file again (to replace the image) still fires onChange.
    e.target.value = "";
    if (!file) return;

    const typeAccepted =
      ACCEPTED_IMAGE_TYPES.includes(file.type) || ACCEPTED_IMAGE_EXTENSION.test(file.name);
    if (!typeAccepted) {
      toast.error("Please choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (!file.size) {
      toast.error("The selected image is empty. Please choose another image.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image is too large. Please choose an image up to 5 MB.");
      return;
    }

    setUploading(true);
    try {
      const image = await readFileAsBase64(file);
      const res = await api("/uploads/thumbnail", {
        method: "POST",
        auth: true,
        body: { image, name: file.name },
      });
      if (!res.url) throw new Error("Image upload failed. Please try again or enter an image URL manually.");
      setValues((v) => ({ ...v, thumbnail: res.url }));
      setErrors((er) => ({ ...er, thumbnail: "" }));
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error(err.message || "Image upload failed. Please try again or enter an image URL manually.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploading) {
      toast.error("Please wait for the image upload to finish");
      return;
    }
    const found = validateEvent(values);
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({ ...values, eventDate: new Date(values.eventDate).toISOString() });
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const input = (name) =>
    `input input-bordered w-full ${errors[name] ? "input-error" : ""}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-5">
      <div className="card-soft space-y-5 p-6 sm:p-8 lg:col-span-3">
        <Field label="Event title" error={errors.title}>
          <input name="title" value={values.title} onChange={change} placeholder="e.g. Winter Clothes Distribution" className={input("title")} />
        </Field>

        <Field label="Description" error={errors.description}>
          <textarea
            name="description"
            value={values.description}
            onChange={change}
            rows={5}
            placeholder="What will volunteers do? What should they bring?"
            className={`textarea textarea-bordered w-full ${errors.description ? "textarea-error" : ""}`}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Event type" error={errors.eventType}>
            <select name="eventType" value={values.eventType} onChange={change} className={`select select-bordered w-full ${errors.eventType ? "select-error" : ""}`}>
              <option value="" disabled>Select a type</option>
              {EVENT_TYPES.map((t) => (<option key={t} value={t}>{t}</option>))}
            </select>
          </Field>
          <Field label="Date and time" error={errors.eventDate}>
            <input type="datetime-local" name="eventDate" min={minDate} value={values.eventDate} onChange={change} className={input("eventDate")} />
          </Field>
        </div>

        <Field label="Location" error={errors.location}>
          <input name="location" value={values.location} onChange={change} placeholder="e.g. Mirpur 10, Dhaka" className={input("location")} />
        </Field>

        <Field label="Thumbnail image URL" error={errors.thumbnail}>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input name="thumbnail" value={values.thumbnail} onChange={change} placeholder="https://..." className={`${input("thumbnail")} flex-1`} />
            {allowImageUpload && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleImageSelect}
                  aria-label="Upload a thumbnail image"
                />
                <button
                  type="button"
                  disabled={uploading || submitting}
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-outline shrink-0 rounded-full px-5 font-semibold"
                >
                  {uploading ? (
                    <>
                      <span className="loading loading-spinner loading-sm" /> Uploading...
                    </>
                  ) : (
                    <>
                      <FaUpload /> {values.thumbnail ? "Replace Image" : "Upload Image"}
                    </>
                  )}
                </button>
              </>
            )}
          </div>
          {allowImageUpload && (
            <p className="mt-1.5 text-xs text-base-content/60">
              JPEG, PNG, or WebP up to 5 MB — or paste an image URL instead.
            </p>
          )}
        </Field>

        <button type="submit" disabled={submitting || uploading} className="btn-main w-full sm:w-auto">
          {submitting && <span className="loading loading-spinner loading-sm" />}
          {submitLabel}
        </button>
      </div>

      <aside className="lg:col-span-2">
        <div className="card-soft sticky top-24 overflow-hidden">
          <div className="grid h-56 place-items-center bg-base-200 text-sm text-base-content/50">
            {isValidUrl(values.thumbnail) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={values.thumbnail} alt="Thumbnail preview" className="h-full w-full object-cover" />
            ) : (
              "Thumbnail preview appears here"
            )}
          </div>
          <div className="space-y-1 p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-primary">{values.eventType || "Event type"}</p>
            <h3 className="text-lg font-bold">{values.title || "Your event title"}</h3>
            <p className="text-sm text-base-content/70">{values.location || "Event location"}</p>
          </div>
        </div>
      </aside>
    </form>
  );
}