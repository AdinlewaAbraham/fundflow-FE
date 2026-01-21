import * as React from 'react';
import { Text, TextProps, View, ViewProps, StyleSheet } from 'react-native';
import { Slot } from '@radix-ui/react-slot';
import {
  Control,
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  Path,
  useFormContext,
} from 'react-hook-form';
import useTheme from '@/hooks/useTheme';
import TextInput from './TextInput';
import { TextInput as RNTextInput } from 'react-native';

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};
FormField.displayName = 'FormField';

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error('useFormField should be used within <FormField>');
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

const FormItem = React.forwardRef<View, ViewProps>(({ children, style, ...props }, ref) => {
  const id = React.useId();

  return (
    <View ref={ref} style={[styles.formItem, style]} {...props}>
      {React.Children.map(children, (child, i) => (
        <View style={i < React.Children.toArray(children).length - 1 ? { marginBottom: 4 } : null}>{child}</View>
      ))}
    </View>
  );
});
FormItem.displayName = 'FormItem';

const FormLabel = React.forwardRef<Text, any>(({ style, ...props }, ref) => {
  const { error } = useFormField();
  const { colors } = useTheme();

  return <Text ref={ref} style={[styles.formLabel, error && { color: colors.error }, style]} {...props} />;
});
FormLabel.displayName = 'FormLabel';

const FormControl = React.forwardRef<React.ElementRef<typeof Slot>, React.ComponentPropsWithoutRef<typeof Slot>>(
  ({ ...props }, ref) => {
    const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

    return (
      <Slot
        ref={ref}
        id={formItemId}
        aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
        aria-invalid={!!error}
        {...props}
      />
    );
  }
);
FormControl.displayName = 'FormControl';

const FormDescription = React.forwardRef<Text, TextProps>(({ style, ...props }, ref) => {
  const { formDescriptionId } = useFormField();
  const { colors } = useTheme();

  return (
    <Text
      ref={ref}
      id={formDescriptionId}
      style={[styles.formDescription, { color: colors.muted }, style]}
      {...props}
    />
  );
});
FormDescription.displayName = 'FormDescription';

const FormMessage = React.forwardRef<Text, TextProps>(({ style, children, ...props }, ref) => {
  const { colors } = useTheme();
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message) : children;

  if (!body) {
    return <View style={{ height: 15 }}></View>;
  }

  return (
    <View style={{ height: 15 }}>
      <Text ref={ref} id={formMessageId} style={[styles.formMessage, { color: colors.error }, style]} {...props}>
        {body}
      </Text>
    </View>
  );
});

FormMessage.displayName = 'FormMessage';

export type FormInputFieldProps<T extends FieldValues> = {
  formLabel: string;
  name: Path<T>;
  fieldIndex: number;
} & Omit<React.ComponentProps<typeof TextInput>, 'onSubmitEditing' | 'value' | 'onChangeText' | 'onBlur'>;

export type FormFieldProps<T extends FieldValues> = {
  handleSubmitEditing: () => void;
  formControl: Control<T>;
} & FormInputFieldProps<T>;

const FormFieldRenderer = <T extends FieldValues>(
  { formLabel, name, handleSubmitEditing, formControl, ...textInputProps }: FormFieldProps<T>,
  ref: React.ForwardedRef<RNTextInput>
) => {
  return (
    <FormField
      control={formControl}
      render={({ field: { onChange, onBlur, value } }) => (
        <FormItem style={{}}>
          <FormLabel>{formLabel}</FormLabel>
          <FormControl>
            <TextInput
              {...textInputProps}
              ref={ref}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              onSubmitEditing={handleSubmitEditing}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
      name={name}
    />
  );
};

export const FormInputField = React.forwardRef(FormFieldRenderer) as <T extends FieldValues>(
  props: FormFieldProps<T> & { ref?: React.ForwardedRef<RNTextInput> }
) => ReturnType<typeof FormFieldRenderer>;

const styles = StyleSheet.create({
  formItem: {},
  formLabel: {
    fontSize: 12.8,
  },
  formDescription: {
    fontSize: 12.8,
  },
  formMessage: {
    fontSize: 12,
  },
});

export { useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField };
