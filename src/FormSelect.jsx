import { getByPath } from "./helpers";

export default function FormSelect({ form, name, children, validators = [], ...props }) {
  // Register validators for this field
  if (validators.length) {
    form._validators.push({ name, rules: validators });
  }

  // Get current value (supports nested fields)
  const value = getByPath(form.values, name) ?? "";

  return (
    <div>
      <select
        {...props}
        value={value}
        onChange={form.bind(name).onChange}
        className=""
      >
        {children}
      </select>

      {getByPath(form.errors, name) && (
        <p className="text-red-500 text-[12px]">
          {getByPath(form.errors, name)}
        </p>
      )}
    </div>
  );
}
