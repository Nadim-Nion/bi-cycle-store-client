import { Col, Typography } from "antd";

const { Title } = Typography;

type TSignInSignUpImageProps = {
  imagePanelHeight: string | number;
  panelPadding: number;
  isSideBySide: boolean;
  BRAND_NAME: string;
  bicyle: string;
};

const SignInSignUpImage = ({
  imagePanelHeight,
  panelPadding,
  isSideBySide,
  BRAND_NAME,
  bicyle,
}: TSignInSignUpImageProps) => {
  return (
    <Col
      xs={24}
      md={12}
      lg={13}
      xl={14}
      style={{
        height: imagePanelHeight,
        padding: panelPadding,
        background: "#eef2ff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Title
        level={isSideBySide ? 3 : 4}
        style={{
          margin: 0,
          color: "#1d2a6b",
          letterSpacing: "-0.01em",
          marginBottom: isSideBySide ? 30 : 12,
        }}
      >
        {BRAND_NAME}
      </Title>

      {/* Image fills the remaining space under the name */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          // src={bicycleImage}
          src={bicyle}
          alt={`${BRAND_NAME} bicycle illustration`}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
    </Col>
  );
};

export default SignInSignUpImage;
