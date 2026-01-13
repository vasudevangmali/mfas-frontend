import { Formik, Form, Field, ErrorMessage} from "formik";
import * as Yup from "yup";
import { generateOTP } from "../services/api";
import { toast } from "react-toastify";

const validationSchema = Yup.object({
    user_id: Yup.number()
        .required("User ID is required"),
    username: Yup.string()
        .required("Username is required"),
    email: Yup.string()
        .email("Invalid Email")
        .required("Email is required"),
    phone_number: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
        .notRequired(),
    auth_method: Yup.string()
        .oneOf(["Email OTP", "SMS OTP", "Authenticator App", "Security Key"], "Invalid Authentiation method")
        .required("Authentication method is required"),
});

function GenerateOTPModal({ onClose, onSuccess }) {
    return (
        <div className="modal-overlay">
            <div className="modal">
                <h3>Generate OTP</h3>
            
                <Formik
                    initialValues={{
                        user_id: "",
                        username: "",
                        email: "",
                        phone_number: "",
                        auth_method: "Email OTP"
                    }}

                    validationSchema={validationSchema}

                    onSubmit={async (values) => {
                        try {
                            await generateOTP(values);
                            toast.success("OTP generated successfully");
                            onSuccess();
                            onClose();
                        } catch {
                            toast.error("Failed to generate OTP");
                        }
                    }}
                >
                    <Form>
                        <Field name="user_id" placeholder="User ID" />
                        <ErrorMessage className="error" name="user_id" component="div" />

                        <Field name="username" placeholder="Username" />
                        <ErrorMessage className="error" name="username" component="div" />

                        <Field name="email" placeholder="Email" />
                        <ErrorMessage className="error" name="email" component="div" />

                        <Field name="phone_number" placeholder="Phone Number" />
                        <ErrorMessage className="error" name="phone_number" component="div" />

                        <Field as="select" name="auth_method">
                            <option>Email OTP</option>
                            <option>SMS OTP</option>
                            <option>Authenticator App</option>
                            <option>Security Key</option>
                        </Field>
                        <ErrorMessage className="error" name="auth_method" component="div" />

                        <button className="secondary-btn" type="submit">Generate OTP</button>
                        <button className="danger-btn" type="button" onClick={onClose}>Cancel</button>
                    </Form>
                </Formik>
            </div>
        </div>
    );
}

export default GenerateOTPModal;