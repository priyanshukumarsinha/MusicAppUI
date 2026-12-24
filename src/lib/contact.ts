export interface ContactDetails {
  name: string;
  email: string;
  message: string;
}

// The problems to show next to each field. An empty object means everything is fine.
export const checkContact = ({ name, email, message }: ContactDetails) => {
  const errors: Partial<ContactDetails> = {};
  if (name.trim().length < 2) errors.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = "Please enter an email address, such as asha@example.com";
  if (message.trim().length < 10) errors.message = "Please write at least 10 letters";
  return errors;
};
