/* eslint-disable @typescript-eslint/no-unused-vars */
// import { Button, Col, Row } from "antd";
// import type { FieldValues, SubmitHandler } from "react-hook-form";
// import PHForm from "../components/form/PHForm";
// import PHInput from "../components/form/PHInput";
// import { Navigate } from "react-router";

// const defaultValues = {
//   email: "johndoe@gmail.com",
//   password: "securePass123",
// };

// const onSubmit: SubmitHandler<FieldValues> = (data) => {
//   console.log(data);
//   <Navigate to="/register" replace={true} />;
// };

// const Login = () => {
//   return (
//     <Row justify="center" align="middle" style={{ height: "100vh" }}>
//       <Col xs={24} sm={18} md={12} lg={8} xl={6}>
//         <h2>Welcome to Bi-Cycle Store. Please Login</h2>

//         <PHForm onSubmit={onSubmit} defaultValues={defaultValues}>
//           <PHInput type="email" name="email" label="Email" />
//           <PHInput type="password" name="password" label="Password" />
//           <Button type="primary" variant="outlined" htmlType="submit">
//             Login
//           </Button>
//         </PHForm>
//       </Col>
//     </Row>
//   );
// };

// export default Login;

import { Button, Col, Grid, Row, Typography } from "antd";
import type { FieldValues, SubmitHandler } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import PHForm from "../components/form/PHForm";
import PHInput from "../components/form/PHInput";
// import SignInSignUpImage from "./SignInSignUpImage";
import { toast } from "sonner";
import bicyle from "../assets/bi-cyle-demo.webp";
import { useLoginMutation } from "../redux/features/auth/authApi";
import { setUser, type TUser } from "../redux/features/auth/authSlice";
import { useAppDispatch } from "../redux/hooks";
import { verifyToken } from "../utils/verifyToken";
import SignInSignUpImage from "./SignInSignUpImage";

const { Title, Text } = Typography;

const Login = () => {
  const BRAND_NAME = "Bi-Cycle Store";
  const { useBreakpoint } = Grid;

  const screens = useBreakpoint();
  const isSideBySide = Boolean(screens.md);

  // Image panel height: banner on small screens, full height beside the form on md+
  const imagePanelHeight = isSideBySide ? "100vh" : screens.sm ? 300 : 220;
  const panelPadding = isSideBySide ? 48 : 16;

  const defaultValues = {
    email: "johndoe@gmail.com",
    password: "securePass123",
  };

  const [login, { error }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (error) {
    console.log("error:", error);
  }

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    const toastId = toast.loading("Logging in...");

    try {
      const userInfo = {
        email: data.email,
        password: data.password,
      };
      const res = await login(userInfo).unwrap();
      const user = verifyToken(res.data.accessToken) as TUser;
      dispatch(setUser({ user, token: res.data.accessToken }));
      toast.success("Login successful", { id: toastId, duration: 2000 });
      if (!res.data.accessToken) {
        toast.error("Login failed. Please try again.", { id: toastId });
      }
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error("Login failed. Please try again.", { id: toastId });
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
            Welcome back
          </Title>
          <Text type="secondary" style={{ display: "block", marginBottom: 24 }}>
            Log in to manage the {BRAND_NAME} warehouse.
          </Text>

          <PHForm onSubmit={onSubmit} defaultValues={defaultValues}>
            <PHInput type="email" name="email" label="Email" />
            <PHInput type="password" name="password" label="Password" />
            <Button type="primary" htmlType="submit" size="large" block>
              Login
            </Button>
          </PHForm>
          <p className="mt-4 text-center text-sm text-gray-600">
            New user? <Link to="/register">Sign up</Link>
          </p>
        </div>
      </Col>
    </Row>
  );
};

export default Login;
