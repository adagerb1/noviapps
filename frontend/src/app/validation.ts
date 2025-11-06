import { configure } from 'vee-validate';

export const setupValidation = () => {
  configure({
    validateOnBlur: true,
    validateOnChange: true,
    validateOnInput: true,
    generateMessage: (ctx) => {
      const field = ctx.field.charAt(0).toUpperCase() + ctx.field.slice(1);
      if (ctx.rule?.name === 'required') {
        return `${field} es obligatorio.`;
      }
      if (ctx.rule?.name === 'email') {
        return `${field} no es válido.`;
      }
      return `${field} no cumple los criterios.`;
    }
  });
};
