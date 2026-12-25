import { useCallback, useMemo, useState } from 'react';
import type { FormErrors } from '@/utils/validators';

/** Formulaire contrôlé : une erreur n'apparaît qu'après la saisie du champ. */
export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validate: (values: T) => FormErrors<T>,
) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [validate, values]);

  const setField = useCallback((field: keyof T, value: string) => {
    setValues(current => ({ ...current, [field]: value }));
  }, []);

  const touchField = useCallback((field: keyof T) => {
    setTouched(current => ({ ...current, [field]: true }));
  }, []);

  const errorOf = (field: keyof T): string | undefined =>
    isSubmitted || touched[field] ? errors[field] : undefined;

  const submit = (onValid: (values: T) => void) => {
    setIsSubmitted(true);
    if (Object.keys(errors).length === 0) {
      onValid(values);
    }
  };

  return { values, setField, touchField, errorOf, submit };
}
