import { getByPath } from "./helpers";

export default function FormInput({
  form,
  name,
  type = "text",
  validators = [],
  ...props
}) {
  if (validators.length) {
    form._validators.push({ name, rules: validators });
  }

  // File input should NOT have a value
  const isFile = type === "file";
  const value = !isFile ? getByPath(form.values, name) ?? "" : undefined;

  return (
    <div>
      <input
        {...props}
        type={type}
        {...(!isFile && { value })}      // only set value for non-file inputs
        onChange={form.bind(name).onChange}
      />
      {getByPath(form.errors, name) && (
        <p className="text-red-500 text-[12px]">{getByPath(form.errors, name)}</p>
      )}
    </div>
  );
}
