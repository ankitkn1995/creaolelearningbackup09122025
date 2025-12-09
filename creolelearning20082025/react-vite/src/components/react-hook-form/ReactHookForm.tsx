// Updated version with improved UI styles applied via Tailwind
import React from 'react';
import { z } from 'zod';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const passwordRegex =
  /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,15}$/;
const phoneRegex = /^[0-9]{10}$/;

export const FormSchema = z
  .object({
    fullName: z.string().min(3, 'Full Name must be at least 3 characters'),
    email: z.email('Invalid email'),
    items: z
      .array(
        z.object({
          title: z.string().min(1, 'Title is required'),
          value: z.string().min(1, 'Value is required'),
        })
      )
      .min(1, 'At least one item is required'),
    age: z
      .any()
      .transform((val) => (val ? Number(val) : undefined))
      .refine((val) => val === undefined || (val > 0 && val <= 150), {
        message: 'Age must be between 1 and 150',
      }),
    phone: z.string().regex(phoneRegex, 'Phone must be 10 digits'),
    password: z
      .string()
      .regex(
        passwordRegex,
        'Password must be 8–15 chars, include 1 uppercase & 1 special char'
      ),
    confirmPassword: z.string(),
    birthDate: z.string().optional(),
    appointmentTime: z.string().optional(),
    meetingDateTime: z.string().optional(),
    document: z.string().optional(),
    supportDocument: z.any().optional(),
    selectMonth: z.string().optional(),
    gender: z.enum(['male', 'female', 'other']),
    website: z.url('Invalid website URL'),
    eventWeek: z.string().optional(),
    agreeTerms: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

export type FormValues = z.infer<typeof FormSchema> & { age?: number };

const EnhancedReactHookForm = () => {
  const initialValues: FormValues = {
    fullName: '',
    email: '',
    items: [{ title: '', value: '' }],
    age: undefined,
    password: '',
    confirmPassword: '',
    birthDate: '',
    appointmentTime: '',
    meetingDateTime: '',
    document: '',
    supportDocument: [''],
    selectMonth: '',
    gender: 'male',
    phone: '',
    website: '',
    eventWeek: '',
    agreeTerms: false,
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: initialValues,
  });

  const { fields, append, remove } = useFieldArray({ name: 'items', control });

  const onSubmit = (data: FormValues) => {
    console.log('Form submitted', data);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <form
        className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-2xl space-y-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <header className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            User Registration Form
          </h1>
          <p className="text-gray-500">Please fill in the details below</p>
        </header>

        {/* Personal Section */}
        <section className="space-y-4 border p-4 rounded-xl bg-gray-50">
          <h2 className="text-xl font-semibold">Personal Information</h2>

          <input
            {...register('fullName')}
            placeholder="Full Name"
            className="input-field"
          />
          <p className="error-text">{errors.fullName?.message}</p>

          <input
            {...register('email')}
            placeholder="Email Address"
            className="input-field"
          />
          <p className="error-text">{errors.email?.message}</p>
          <input
            {...register('phone')}
            placeholder="Phone number"
            className="input-field"
          />
          <p className="error-text">{errors.phone?.message}</p>

          <input
            type="number"
            {...register('age')}
            placeholder="Age"
            className="input-field"
          />
          <p className="error-text">{errors.age?.message}</p>
          <div className="space-y-2">
            <p className="font-medium">Gender</p>

            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="male"
                  {...register('gender')}
                  className="w-4 h-4"
                />
                Male
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="female"
                  {...register('gender')}
                  className="w-4 h-4"
                />
                Female
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="other"
                  {...register('gender')}
                  className="w-4 h-4"
                />
                Other
              </label>
            </div>

            <p className="error-text">{errors.gender?.message}</p>
          </div>
        </section>

        {/* Password Section */}
        <section className="space-y-4 border p-4 rounded-xl bg-gray-50">
          <h2 className="text-xl font-semibold">Security</h2>

          <input
            type="password"
            {...register('password')}
            placeholder="Password"
            className="input-field"
          />
          <p className="error-text">{errors.password?.message}</p>

          <input
            type="password"
            {...register('confirmPassword')}
            placeholder="Confirm Password"
            className="input-field"
          />
          <p className="error-text">{errors.confirmPassword?.message}</p>
        </section>

        {/* Dynamic Fields */}
        <section className="space-y-4 border p-4 rounded-xl bg-gray-50">
          <h2 className="text-xl font-semibold">Dynamic Items</h2>

          {fields.map((field, index) => (
            <div key={field.id} className="flex flex-col gap-2">
              <input
                {...register(`items.${index}.title`)}
                placeholder="Title"
                className="input-field"
              />
              <p className="error-text">
                {errors.items?.[index]?.title?.message}
              </p>

              <input
                {...register(`items.${index}.value`)}
                placeholder="Value"
                className="input-field"
              />
              <p className="error-text">
                {errors.items?.[index]?.value?.message}
              </p>

              {index > 0 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="btn-danger"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => append({ title: '', value: '' })}
            className="btn-primary"
          >
            + Add Item
          </button>
          <p className="error-text">{errors.items?.message}</p>
        </section>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            {...register('agreeTerms')}
            className="w-4 h-4 cursor-pointer"
          />
          <span>I agree to the terms and conditions</span>
        </label>
        <p className="error-text">{errors.agreeTerms?.message}</p>
        <input
          {...register('website')}
          placeholder="Website"
          className="input-field"
        />
        <p className="error-text">{errors.website?.message}</p>
        <button type="submit" className="btn-submit">
          Submit Form
        </button>
      </form>
    </div>
  );
};

export default EnhancedReactHookForm;
