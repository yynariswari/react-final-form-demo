import React from "react";
import { Form, Field } from "react-final-form";

const validate = (values) => {
  const errors = {};

  if (!values.nama) errors.nama = "Nama tidak boleh kosong";
  else if (values.nama.length < 5) errors.nama = "Nama minimal 5 karakter";
  else if (values.nama.length > 12) errors.nama = "Nama maksimal 12 karakter";

  if (!values.email) errors.email = "Email tidak boleh kosong";

  if (!values.password) errors.password = "Password tidak boleh kosong";
  else if (values.password.length < 6)
    errors.password = "Password minimal 6 karakter";

  return errors;
};

const SimpleForm = () => {
  const onSubmit = (values) => {
    alert("Form berhasil submit!\n" + JSON.stringify(values, null, 2));
    console.log("Form Data:", values);
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      render={({ handleSubmit, form, submitting, pristine }) => (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nama</label>
            <Field name="nama">
              {({ input, meta }) => (
                <div>
                  <input {...input} type="text" placeholder="Nama" />
                  {meta.error && meta.touched && (
                    <span className="error">{meta.error}</span>
                  )}
                </div>
              )}
            </Field>
          </div>

          <div className="form-group">
            <label>Email</label>
            <Field name="email">
              {({ input, meta }) => (
                <div>
                  <input {...input} type="email" placeholder="Email" />
                  {meta.error && meta.touched && (
                    <span className="error">{meta.error}</span>
                  )}
                </div>
              )}
            </Field>
          </div>

          <div className="form-group">
            <label>Password</label>
            <Field name="password">
              {({ input, meta }) => (
                <div>
                  <input {...input} type="password" placeholder="Password" />
                  {meta.error && meta.touched && (
                    <span className="error">{meta.error}</span>
                  )}
                </div>
              )}
            </Field>
          </div>

          <div className="buttons">
            <button type="submit" disabled={submitting || pristine}>
              Submit
            </button>
            <button
              type="button"
              onClick={form.reset}
              style={{ marginLeft: 10 }}
            >
              Reset
            </button>
          </div>
        </form>
      )}
    />
  );
};

export default SimpleForm;
