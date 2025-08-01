import React from 'react'
import { useFormContext } from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import type { Question } from '../types'

interface TextQuestionProps {
  question: Question
}

export const TextQuestion: React.FC<TextQuestionProps> = ({ question }) => {
  const { control } = useFormContext()

  return (
    <FormField
      control={control}
      name={question.id}
      render={({ field }) => (
        <FormItem className='space-y-3'>
          <FormLabel className='text-base font-medium'>
            {question.question}
            {question.required && (
              <span className='text-destructive ml-1'>*</span>
            )}
          </FormLabel>
          {question.hint && <FormDescription>{question.hint}</FormDescription>}
          <FormControl>
            <Textarea
              {...field}
              placeholder='回答を入力してください...'
              className='min-h-[120px] resize-none'
              maxLength={question.validation?.maxLength}
            />
          </FormControl>
          {question.validation?.maxLength && (
            <div className='text-sm text-muted-foreground text-right'>
              {field.value?.length || 0} / {question.validation.maxLength}
            </div>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
