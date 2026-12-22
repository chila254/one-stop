"use client";

import { useState, useTransition } from "react";
import { submitJobApplicationAction } from "@/lib/application-actions";
import { uploadApplicationFile, APPLICATION_MAX_BYTES } from "@/lib/application-upload";

type RoleOption = { id: string; title: string };

type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: string;
};


export default function ApplyForm({ roles }: { roles: RoleOption[] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [openingId, setOpeningId] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [cvText, setCvText] = useState("");
  const [coverLetterText, setCoverLetterText] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [cvUrl, setCvUrl] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [cvProgress, setCvProgress] = useState(0);
  const [coverProgress, setCoverProgress] = useState(0);
  const [result, setResult] = useState<FormState | undefined>(undefined);
  const [pending, startTransition] = useTransition();

  function handleRoleChange(value: string) {
    setOpeningId(value);
    const role = roles.find((item) => item.id === value);
    setRoleTitle(role ? role.title : "General application");
  }

  function validateFile(file: File | null, label: string): string | null {
    if (!file) return null;
    if (file.size > APPLICATION_MAX_BYTES) {
      return `${label} must be 10 MB or smaller.`;
    }
    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(undefined);

    const cvError = validateFile(cvFile, "CV");
    const coverError = validateFile(coverFile, "Cover letter");
    if (cvError || coverError) {
      setResult({
        error: "Check the fields marked below.",
        fieldErrors: {
          ...(cvError ? { cvText: cvError } : {}),
          ...(coverError ? { coverLetterText: coverError } : {}),
        },
      });
      return;
    }

    try {
      let nextCvUrl = cvUrl;
      if (cvFile) {
        nextCvUrl = await uploadApplicationFile(cvFile, (percent) =>
          setCvProgress(percent),
        );
        setCvUrl(nextCvUrl);
      }

      let nextCoverUrl = coverUrl;
      if (coverFile) {
        nextCoverUrl = await uploadApplicationFile(coverFile, (percent) =>
          setCoverProgress(percent),
        );
        setCoverUrl(nextCoverUrl);
      }

      const formData = new FormData();
      formData.set("name", name);
      formData.set("email", email);
      formData.set("phone", phone);
      formData.set("openingId", openingId);
      formData.set("roleTitle", roleTitle || (openingId ? "" : "General application"));
      formData.set("cvUrl", nextCvUrl);
      formData.set("cvText", cvText);
      formData.set("coverLetterUrl", nextCoverUrl);
      formData.set("coverLetterText", coverLetterText);

      startTransition(async () => {
        const response = await submitJobApplicationAction(undefined, formData);
        setResult(response);
        if (response?.success) {
          setName("");
          setEmail("");
          setPhone("");
          setOpeningId("");
          setRoleTitle("");
          setCvText("");
          setCoverLetterText("");
          setCvFile(null);
          setCoverFile(null);
          setCvUrl("");
          setCoverUrl("");
          setCvProgress(0);
          setCoverProgress(0);
        }
      });
    } catch (error) {
      setResult({
        error:
          error instanceof Error
            ? error.message
            : "Could not send your application.",
      });
    }
  }

  const fieldErrors = result?.fieldErrors ?? {};

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {result?.success ? (
        <p className="rounded-xl border border-leaf-200 bg-leaf-50 px-4 py-3 text-sm font-medium text-leaf-900">
          {result.success}
        </p>
      ) : null}
      {result?.error ? (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {result.error}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Full name</span>
          <input
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
          {fieldErrors.name ? (
            <span className="mt-1 block text-xs text-red-600">{fieldErrors.name}</span>
          ) : null}
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Role you want</span>
          <select
            value={openingId}
            onChange={(event) => handleRoleChange(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          >
            <option value="">General application</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Email</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
          {fieldErrors.email ? (
            <span className="mt-1 block text-xs text-red-600">{fieldErrors.email}</span>
          ) : null}
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-600">Phone</span>
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
          />
          {fieldErrors.phone ? (
            <span className="mt-1 block text-xs text-red-600">{fieldErrors.phone}</span>
          ) : null}
        </label>
      </div>

      <div className="rounded-2xl border border-line bg-card p-4">
        <p className="text-sm font-semibold text-heading">CV</p>
        <p className="mt-1 text-xs text-ink-600">
          Upload a file (max 10 MB) or write it below.
        </p>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt,.rtf,.odt,.png,.jpg,.jpeg"
          onChange={(event) => setCvFile(event.target.files?.[0] ?? null)}
          className="mt-3 block w-full text-sm text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700"
        />
        {cvFile ? (
          <p className="mt-2 text-xs text-ink-600">
            {cvFile.name} ({Math.round(cvFile.size / 1024)} KB)
            {cvProgress > 0 && cvProgress < 100 ? ` · Uploading ${cvProgress}%` : ""}
          </p>
        ) : null}
        <textarea
          value={cvText}
          onChange={(event) => setCvText(event.target.value)}
          rows={6}
          placeholder="Or write your CV here..."
          className="mt-3 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
        {fieldErrors.cvText || fieldErrors.cvUrl ? (
          <span className="mt-1 block text-xs text-red-600">
            {fieldErrors.cvText || fieldErrors.cvUrl}
          </span>
        ) : null}
      </div>

      <div className="rounded-2xl border border-line bg-card p-4">
        <p className="text-sm font-semibold text-heading">Cover letter</p>
        <p className="mt-1 text-xs text-ink-600">
          Upload a file (max 10 MB) or write it below.
        </p>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt,.rtf,.odt,.png,.jpg,.jpeg"
          onChange={(event) => setCoverFile(event.target.files?.[0] ?? null)}
          className="mt-3 block w-full text-sm text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-brand-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700"
        />
        {coverFile ? (
          <p className="mt-2 text-xs text-ink-600">
            {coverFile.name} ({Math.round(coverFile.size / 1024)} KB)
            {coverProgress > 0 && coverProgress < 100 ? ` · Uploading ${coverProgress}%` : ""}
          </p>
        ) : null}
        <textarea
          value={coverLetterText}
          onChange={(event) => setCoverLetterText(event.target.value)}
          rows={6}
          placeholder="Or write your cover letter here..."
          className="mt-3 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-900 focus:border-brand-500 focus:outline-none"
        />
        {fieldErrors.coverLetterText || fieldErrors.coverLetterUrl ? (
          <span className="mt-1 block text-xs text-red-600">
            {fieldErrors.coverLetterText || fieldErrors.coverLetterUrl}
          </span>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-accent-400 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send application"}
      </button>
    </form>
  );
}
