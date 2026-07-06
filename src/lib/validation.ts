import * as Yup from "yup";

export const productSchema = Yup.object({
  name: Yup.string().trim().min(2, "Too short").max(60, "Too long").required("Required"),
  category: Yup.string().required("Pick a category"),
  price: Yup.number().typeError("Must be a number").positive("Must be > 0").required("Required"),
  stock: Yup.number().typeError("Must be a number").min(0, "Cannot be negative").integer().required("Required"),
  image: Yup.string().url("Must be a valid URL").required("Required"),
  rating: Yup.number().min(1, "Min 1").max(5, "Max 5").required("Required"),
  description: Yup.string().min(10, "Min 10 chars").max(300, "Max 300 chars").required("Required"),
  brand: Yup.string().trim().min(2).max(40).required("Required"),
  discount: Yup.number().min(0).max(90).notRequired(),
});

export const CATEGORIES = [
  "Lighting",
  "Objects",
  "Audio",
  "Textiles",
  "Wearables",
  "Aroma",
  "Workspace",
];