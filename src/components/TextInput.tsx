import { forwardRef } from "react";
import {
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
} from "react-native";

export interface TextInputProps extends RNTextInputProps {
  className?: string;
}

export const TextInput = forwardRef<RNTextInput, TextInputProps>(
  ({ className = "", style, ...props }, ref) => {
    return (
      <RNTextInput
        ref={ref}
        className={`font-sans ${className}`}
        style={style}
        {...props}
      />
    );
  },
);

TextInput.displayName = "TextInput";
