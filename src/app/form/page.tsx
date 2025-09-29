"use client";

import React from 'react'
import { useForm } from 'react-hook-form'

type FormInput = {
    email: string;
    password: string;
};

const Form = () => {

    const { register, handleSubmit, formState: { errors } } = useForm<FormInput>({mode: "onChange"});

    const onSubmit = (data: FormInput) => {
        console.log(data);
    }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
    <div>
        <label>メールアドレス</label>
        <div>
            <input
            type="email"
            {...register("email", {
                required: "メールアドレスは必須です",
                pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "正しいメールアドレスを入力してください",
                },
            })}
            className="border border-black rounded-md p-2 mb-2"
            />
        </div>
        <div className="text-red-500 text-sm">
            {errors.email && <p>{errors.email.message}</p>}
        </div>
    </div>
    </form>
  )
}

export default Form