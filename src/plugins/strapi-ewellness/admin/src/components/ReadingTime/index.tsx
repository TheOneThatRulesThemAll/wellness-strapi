import {
  Box,
  Field,
  FieldAction,
  FieldError,
  FieldHint,
  FieldInput,
  FieldLabel,
  Stack,
  Flex,
} from "@strapi/design-system";

import { useCMEditViewDataManager } from "@strapi/helper-plugin";
import * as React from "react";

interface Props {
  attribute: any;
  description: any;
  placeholder: string;
  disabled: boolean;
  error: boolean;
  intlLabel: any;
  labelAction: string;
  name: string;
  onChange(v: any): void;
  value: string;
}

const Input = React.forwardRef<any, Props>((props, ref) => {
  const { attribute, disabled, intlLabel, name, onChange, value } = props;

  const { modifiedData } = useCMEditViewDataManager();

  const virtualDom = document.implementation.createHTMLDocument("rtv");

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      virtualDom.body.innerHTML = modifiedData.content;
      const text = virtualDom.body.innerText;
      const wordsPerMinute = 200;
      const words = text.split(" ").length;
      const minutes = words / wordsPerMinute;
      const readTime = Math.ceil(minutes);
      onChange({ target: { name, value: readTime } });
    }, 1000);

    return () => clearTimeout(timeout);
  }, [modifiedData.content]);

  return (
    <Box>
      <Field id={name} name={name}>
        <FieldLabel>Reading time</FieldLabel>
        <Stack spacing={1}>
          <FieldInput ref={ref} disabled={true} value={value + " minutes"} />
        </Stack>
      </Field>
    </Box>
  );
});

export default Input;
