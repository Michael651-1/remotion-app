import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  firma: string;
  ort: string;
};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={300}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
      defaultProps={{
        firma: "Musterfirma GmbH",
        ort: "Musterstadt",
      }}
    />
  );
};

const LOGO_SIZE = 180;
const MARGIN = 40;
const FLY_IN_DURATION_FRAMES = 150; // 5s bei 30fps

export const MyComponent: React.FC<Props> = ({ firma, ort }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    durationInFrames: FLY_IN_DURATION_FRAMES,
    config: {
      damping: 14,
      mass: 0.8,
    },
  });

  const startX = width + LOGO_SIZE / 2;
  const startY = height + LOGO_SIZE / 2;
  const endX = MARGIN;
  const endY = MARGIN;

  const x = interpolate(progress, [0, 1], [startX, endX], {
    extrapolateRight: "clamp",
  });
  const y = interpolate(progress, [0, 1], [startY, endY], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(
    frame,
    [FLY_IN_DURATION_FRAMES, FLY_IN_DURATION_FRAMES + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      <Img
        src={staticFile("logo.webp")}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: LOGO_SIZE,
          height: LOGO_SIZE,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontFamily: "sans-serif",
            fontSize: 48,
            fontWeight: "bold",
            color: "#0f172a",
            textAlign: "center",
          }}
        >
          Hallo bei {firma} in {ort} 👋
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
