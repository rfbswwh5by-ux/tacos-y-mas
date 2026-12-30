import * as React from "react";

const Image = React.forwardRef(
  (
    {
      src,
      alt = "",
      fittingType: _fittingType,
      originWidth: _originWidth,
      originHeight: _originHeight,
      focalPointX: _focalPointX,
      focalPointY: _focalPointY,
      quality: _quality,
      onError,
      ...props
    },
    ref,
  ) => {
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
      setFailed(false);
    }, [src]);

    if (!src || failed) {
      return (
        <div
          role="img"
          aria-label={alt || "Image"}
          className={`bg-muted ${props.className || ""}`}
        />
      );
    }

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        onError={(event) => {
          setFailed(true);
          onError?.(event);
        }}
        {...props}
      />
    );
  },
);

Image.displayName = "Image";

export { Image };
