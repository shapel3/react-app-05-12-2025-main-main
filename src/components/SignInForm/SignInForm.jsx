import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import styles from "./SignInForm.scss";

const signInSchema = Yup.object({
  email: Yup.string().trim().email().required(),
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
      {() => (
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
            className={styles.submitButton}
          />
        </Form>
      )}
    </Formik>
  );
};

export default SignInForm;