import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { verifyOTP } from "../services/api";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
  otp_code: Yup.string()
    .required("OTP is required")
    .length(6, "OTP must be 6 digits")
});

function VerifyOTPModal({ record, onClose, onSuccess }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
      <h3>Verify OTP for {record.username}</h3>
        <Formik
          initialValues={{ otp_code: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values) => {
            try {
              await verifyOTP({
                auth_id: record.auth_id,
                otp_code: values.otp_code
              });
              toast.success("OTP verified successfully");
              onSuccess();
              onClose();
            } catch {
              toast.error("OTP verification failed");
            }
          }}
        >
          <Form>
            <Field name="otp_code" placeholder="Enter OTP" />
            <ErrorMessage name="otp_code" component="div" />

            <button className="secondary-btn" type="submit">Verify</button>
            <button className="danger-btn" type="button" onClick={onClose}>Cancel</button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}

export default VerifyOTPModal;
