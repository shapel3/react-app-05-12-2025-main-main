import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import styles from "./SignInForm.module.scss";

const signInSchema = Yup.object({
  email: Yup.string().trim().email('enter correct email,please').required('re'),
  password: Yup.string().min(6).max(16).required()
});

const SignInForm = () => {
  const onSubmit = (values, formikBag) => {
    console.log(values);
    formikBag.resetForm();
  };

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      onSubmit={onSubmit}
      validationSchema={signInSchema}
    >
      {(formikProps) => {
  console.log(formikProps.isValid);
  console.log(formikProps.isValiding);

  return (
    <Form className={styles.loginForm}>
      <label>
        <span>email: </span>
        <Field type="email" name="email" />
        <ErrorMessage name="email" />
      </label>

      <label>
        <span>password: </span>
        <Field type="password" name="password" />
        <ErrorMessage name="password" />
      </label>

      <input
        type="submit"
        value="sign in"
        className={styles.submitButton} disabled={formikProps.isValid}
      />
    </Form>
  );
}}
    </Formik>
  );
};

export default SignInForm;