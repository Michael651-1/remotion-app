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

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={90}
      fps={30}
      width={1280}
      height={720}
      calculateMetadata={calculateMetadata}
    />
  );
};

const LOGO_SIZE = 180;
const MARGIN = 40;

export const MyComponent: React.FC<Props> = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: {
      damping: 14,
      mass: 0.8,
    },
  });

  const startX = width + LOGO_SIZE / 2;
  const startY = height + LOGO_SIZE / 2;
  const endX = MARGIN;
  const endY = MARGIN;

  const x = interpolate(progress, [0, 1], [startX, endX]);
  const y = interpolate(progress, [0, 1], [startY, endY]);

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
    </AbsoluteFill>
  );
};
