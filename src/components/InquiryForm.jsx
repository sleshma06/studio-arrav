import { useRef, useState } from "react";

const initialValues = { name: "", email: "", type: "", location: "", message: "" };
const projectTypes = ["New residence", "Renovation", "Interior design", "Hospitality / guesthouse"];

// Pure function: takes the form values, returns an object of error messages.
function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = "Please enter your name.";
  if (!v.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    errors.email = "That email address doesn't look right.";
  if (!v.type) errors.type = "Please choose a project type.";
  if (!v.location.trim()) errors.location = "Please tell us where the site is.";
  if (v.message.trim().length < 30)
    errors.message = "Please describe the project in at least 30 characters.";
  return errors;
}

const fieldClass =
  "mt-2 w-full border-0 border-b border-charcoal/40 bg-transparent py-3 text-base outline-none transition-colors focus:border-bronze aria-[invalid=true]:border-charcoal";

export default function InquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    // Clear that field's error as soon as the user edits it
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid]?.focus(); // jump to the first problem
      return;
    }

    // No backend required. To send for real, POST `values` to Formspree here:
    // await fetch("https://formspree.io/f/YOUR_ID", { method: "POST", body: JSON.stringify(values), headers: { "Content-Type": "application/json" } })
    setSubmitted(true);
    setValues(initialValues);
  };

  // Shared props for every input, including accessibility attributes
  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    className: fieldClass,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const Error = ({ name }) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-charcoal">
        — {errors[name]}
      </p>
    ) : null;

  return (
    <section id="inquiry" className="scroll-mt-16 border-t border-stone">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-36">
        <div className="md:col-span-4">
          <p className="meta text-bronze">Project Inquiry</p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight md:text-6xl">
            Planning a house?
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed md:text-base">
            Tell us about the site and what you have in mind. We take on a small number of
            commissions each year and reply within five working days.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {submitted ? (
            <div role="status" className="border border-stone p-8">
              <h3 className="font-display text-3xl font-medium">Thank you.</h3>
              <p className="mt-3 text-sm leading-relaxed md:text-base">
                Your inquiry has reached the studio. We will write back within five working days.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="meta mt-6 border-b border-charcoal pb-1 hover:border-bronze hover:text-bronze">
                Send another inquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="grid gap-8">
              <div>
                <label htmlFor="name" className="meta">Name</label>
                <input type="text" autoComplete="name" {...field("name")} />
                <Error name="name" />
              </div>

              <div>
                <label htmlFor="email" className="meta">Email</label>
                <input type="email" autoComplete="email" {...field("email")} />
                <Error name="email" />
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="type" className="meta">Project type</label>
                  <select {...field("type")}>
                    <option value="">Select…</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <Error name="type" />
                </div>
                <div>
                  <label htmlFor="location" className="meta">Site location</label>
                  <input type="text" {...field("location")} />
                  <Error name="location" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="meta">About the project</label>
                <textarea rows={5} {...field("message")} />
                <Error name="message" />
              </div>

              <button
                type="submit"
                className="meta w-full border border-charcoal px-8 py-4 transition-colors hover:border-bronze hover:bg-bronze hover:text-limestone sm:w-auto sm:justify-self-start"
              >
                Send inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
