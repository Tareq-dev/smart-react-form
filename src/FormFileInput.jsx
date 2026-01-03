import { getByPath, setByPath } from "./helpers";
import { useRef, useEffect } from "react";

export default function FormFileInput({ form, name, validators = [], ...props }) {
  const inputRef = useRef();

  // register validators
  if (validators.length) {
    form._validators.push({ name, rules: validators });
  }

  const error = getByPath(form.errors, name);

  const handleChange = (e) => {
    const file = e.target.files[0];

    form.setValues((prev) => {
      const copy = structuredClone(prev);
      setByPath(copy, name, file);
      return copy;
    });

    form.clearErrors(); // optional: clear errors on change
  };

  // register reset function with the form
  useEffect(() => {
    form.registerFileResetter(name, () => {
      if (getByPath(form.values, name) && inputRef.current) {
        inputRef.current.value = "";
        form.setValues((prev) => {
          const copy = structuredClone(prev);
          setByPath(copy, name, undefined);
          return copy;
        });
      }
    });
  }, [name, form]);

  return (
    <div className="flex flex-col gap-1">
      <input {...props} type="file" ref={inputRef} onChange={handleChange} />
      {error && <p className="text-red-500 text-[12px]">{error}</p>}
    </div>
  );
}
