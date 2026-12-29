/* eslint-disable @typescript-eslint/no-unused-vars */

import { Button, Col, Grid, Row, Typography } from "antd";
import type { FieldValues, SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import PHForm from "../components/form/PHForm";
import PHInput from "../components/form/PHInput";
import { toast } from "sonner";
import bicyle from "../assets/bi-cyle-demo.webp";
import { useRegisterMutation } from "../redux/features/auth/authApi";
import { setUser, type TUser } from "../redux/features/auth/authSlice";
import { useAppDispatch } from "../redux/hooks";
import { verifyToken } from "../utils/verifyToken";
import SignInSignUpImage from "./SignInSignUpImage";
import PHSelect from "../components/form/PHSelect";
const { Title, Text } = Typography;


const Register = () => {
const BRAND_NAME = "Bi-Cycle Store";
  const { useBreakpoint } = Grid;

  const screens = useBreakpoint();
  const isSideBySide = Boolean(screens.md);

  // Image panel height: banner on small screens, full height beside the form on md+
  const imagePanelHeight = isSideBySide ? "100vh" : screens.sm ? 300 : 220;
  const panelPadding = isSideBySide ? 48 : 16;

  const roleOptions = [
    { label: "User", value: "user" },
    { label: "Admin", value: "admin" },
  ];

  /* const defaultValues = {
    email: "alice@gmail.com",
    password: "securePass123",
    name: "Alice Johnson",
    role: "user",
  }; */

  const [register, {error}] = useRegisterMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (error) {
    console.log("error:", error);
  }

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const toastId = toast.loading("Registering...");

    try {
      const userInfo = {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role || "user", // Default role to "user" if not provided
      };
      const res = await register(userInfo).unwrap();
      const user = verifyToken(res.data.accessToken) as TUser;
      dispatch(setUser({ user, token: res.data.accessToken }));
      toast.success("Registration successful", { id: toastId, duration: 2000 });
      if (!res.data.accessToken) {
        toast.error("Registration failed. Please try again.", { id: toastId });
      }
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error("Registration failed. Please try again.", { id: toastId });
    }
  };

  return (
     <Row style={{ minHeight: "100vh", alignContent: "flex-start" }}>
      {/* Image Part */}
      <SignInSignUpImage
        imagePanelHeight={imagePanelHeight}
        panelPadding={panelPadding}
        isSideBySide={isSideBySide}
        BRAND_NAME={BRAND_NAME}
        bicyle={bicyle}
      />

      {/* Form Part */}
      <Col
        xs={24}
        md={12}
        lg={11}
        xl={10}
        style={{
          minHeight: isSideBySide ? "100vh" : undefined,
          padding: isSideBySide ? 48 : 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: "100%", maxWidth: 400 }}>
          <Title level={screens.md ? 2 : 3} style={{ marginBottom: 4 }}>
            Create an account
          </Title>
          <Text type="secondary" style={{ display: "block", marginBottom: 24 }}>
            Sign up to manage the {BRAND_NAME} warehouse.
          </Text>

          <PHForm onSubmit={onSubmit}> {/* defaultValues={defaultValues} */}
            <PHInput type="text" name="name" label="Full Name" />
            <PHInput type="email" name="email" label="Email" />
            <PHInput type="password" name="password" label="Password" />
            <PHSelect name="role" label="Role" options={roleOptions} />
            <Button type="primary" htmlType="submit" size="large" block>
              Register
            </Button>
          </PHForm>
          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login">Log in</Link> {/* login */}
          </p>
        </div>
      </Col>
    </Row>
  );
};

export default Register;
