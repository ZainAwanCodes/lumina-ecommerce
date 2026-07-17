import { AnimatePresence, motion } from "framer-motion";
import { Formik, Form, Field, type FieldProps } from "formik";
import { X, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { productSchema, CATEGORIES } from "../lib/validation";
import { useStore } from "../store/useStore";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
}

const initial = {
  name: "",
  category: "",
  price: "" as unknown as number,
  stock: "" as unknown as number,
  image: "",
  rating: 5 as number,
  description: "",
  brand: "",
  discount: "" as unknown as number,
};

export function AddProductModal({ open, onClose }: Props) {
  const addProduct = useStore((s) => s.addProduct);
  const navigate = useNavigate();
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-md" />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`glass-strong relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[32px] p-6 sm:p-8 ${
              shake ? "animate-shake" : ""
            }`}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/80 shadow-md transition-transform hover:scale-110 hover:rotate-90"
            >
              <X className="size-4" />
            </button>

            <div className="mb-6 flex items-center gap-3">
              <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/30">
                <Sparkles className="size-5" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">List a new piece</h2>
                <p className="text-sm text-slate-500">Add it to the curated collection.</p>
              </div>
            </div>

            <Formik
              initialValues={initial}
              validationSchema={productSchema}
              onSubmit={async (values, { resetForm, setSubmitting }) => {
                await new Promise((r) => setTimeout(r, 700));
                const product = addProduct({
                  name: values.name.trim(),
                  category: values.category,
                  price: Number(values.price),
                  stock: Number(values.stock),
                  image: values.image,
                  rating: Number(values.rating),
                  description: values.description,
                  brand: values.brand.trim(),
                  discount: values.discount ? Number(values.discount) : undefined,
                });
                toast.success(`${values.name} has been listed`);
                resetForm();
                setSubmitting(false);
                onClose();
                navigate(`/product/${product.slug}`);
              }}
            >
              {({ isSubmitting, isValid, submitCount }) => {
                if (submitCount > 0 && !isValid && !shake) {
                  setTimeout(() => setShake(true), 0);
                  setTimeout(() => setShake(false), 500);
                }
                return (
                  <Form className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Input name="name" label="Product name" placeholder="e.g. Aura Glass Globe" />
                      <SelectField name="category" label="Category" options={CATEGORIES} />
                      <Input name="brand" label="Brand" placeholder="e.g. Lumina" />
                      <Input name="image" label="Image URL" placeholder="https://…" />
                      <Input name="price" label="Price ($)" type="number" placeholder="199" />
                      <Input name="stock" label="Stock" type="number" placeholder="10" />
                      <Input name="rating" label="Rating (1–5)" type="number" placeholder="5" />
                      <Input name="discount" label="Discount % (optional)" type="number" placeholder="10" />
                    </div>
                    <Textarea name="description" label="Description" />

                    <div className="flex items-center justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full px-5 py-3 text-sm font-semibold text-slate-500 hover:text-slate-900"
                      >
                        Cancel
                      </button>
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-7 py-3 text-sm font-bold text-white shadow-xl shadow-brand-primary/30 disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="size-4 animate-spin" /> Listing…
                          </>
                        ) : (
                          "Publish piece"
                        )}
                      </motion.button>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Input({
  name,
  label,
  type = "text",
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">
            {label}
          </span>
          <input
            {...field}
            type={type}
            placeholder={placeholder}
            className={`w-full rounded-2xl border bg-white/70 px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${
              meta.touched && meta.error
                ? "border-rose-300 focus:ring-rose-200"
                : "border-slate-200 focus:border-brand-primary/50 focus:ring-brand-primary/20"
            }`}
          />
          <AnimatePresence>
            {meta.touched && meta.error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1.5 text-xs font-semibold text-rose-500"
              >
                {meta.error}
              </motion.p>
            )}
          </AnimatePresence>
        </label>
      )}
    </Field>
  );
}

function Textarea({ name, label }: { name: string; label: string }) {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">
            {label}
          </span>
          <textarea
            {...field}
            rows={3}
            placeholder="A short, evocative product description…"
            className={`w-full resize-none rounded-2xl border bg-white/70 px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${
              meta.touched && meta.error
                ? "border-rose-300 focus:ring-rose-200"
                : "border-slate-200 focus:border-brand-primary/50 focus:ring-brand-primary/20"
            }`}
          />
          <AnimatePresence>
            {meta.touched && meta.error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1.5 text-xs font-semibold text-rose-500"
              >
                {meta.error}
              </motion.p>
            )}
          </AnimatePresence>
        </label>
      )}
    </Field>
  );
}

function SelectField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-500">
            {label}
          </span>
          <select
            {...field}
            className={`w-full appearance-none rounded-2xl border bg-white/70 px-4 py-3 text-sm outline-none transition-all focus:ring-2 ${
              meta.touched && meta.error
                ? "border-rose-300 focus:ring-rose-200"
                : "border-slate-200 focus:border-brand-primary/50 focus:ring-brand-primary/20"
            }`}
          >
            <option value="">Select a category</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <AnimatePresence>
            {meta.touched && meta.error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1.5 text-xs font-semibold text-rose-500"
              >
                {meta.error}
              </motion.p>
            )}
          </AnimatePresence>
        </label>
      )}
    </Field>
  );
}