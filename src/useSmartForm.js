import { useState } from "react";
import { setByPath, getByPath } from "./helpers";

export function useSmartForm() {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  // internal map to track file input reset functions
  const _fileResetters = {};

  const bind = (name) => {
    const value = getByPath(values, name);

    return {
      name,
      value: value === undefined ? "" : value,
      checked: typeof value === "boolean" ? value : undefined,
      onChange: (e) => {
        let v = e.target.value;
        if (e.target.type === "number") v = Number(v);
        if (e.target.type === "checkbox") v = e.target.checked;
        if (e.target.type === "file") v = e.target.files[0];

        setValues((p) => {
          const copy = structuredClone(p);
          setByPath(copy, name, v);
          return copy;
        });

        // clear error on change
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      },
    };
  };

  const validate = (validators = []) => {
    const errs = {};
    validators.forEach(({ name, rules }) => {
      const value = getByPath(values, name);
      for (let rule of rules) {
        const res = rule(value, values);
        if (res) {
          errs[name] = res;
          break;
        }
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit =
    (cb, validators = []) =>
    (e) => {
      e.preventDefault();
      if (validate(validators)) cb(values);
    };

  // ----------------- RESET FUNCTIONS -----------------

  const reset = () => {
    setValues({});
    setErrors({});

    // reset file inputs only if they have a file
    Object.values(_fileResetters).forEach((resetFn) => {
      resetFn?.();
    });
  };

  const resetField = (name) => {
    setValues((p) => {
      const copy = structuredClone(p);
      setByPath(copy, name, "");
      return copy;
    });
    setErrors((e) => {
      const c = { ...e };
      delete c[name];
      return c;
    });

    // reset file input if it's registered
    _fileResetters[name]?.();
  };

  const resetWith = (data) => {
    setValues(structuredClone(data));
    setErrors({});
  };

  const clearErrors = () => setErrors({});

  // helper for FormFileInput to register itself
  const registerFileResetter = (name, resetFn) => {
    _fileResetters[name] = resetFn;
  };

  return {
    bind,
    submit,
    reset,
    setValues,
    resetField,
    resetWith,
    clearErrors,
    registerFileResetter, 
    errors,
    values,
  };
}
