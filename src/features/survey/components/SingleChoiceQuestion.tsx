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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import type { Question } from '../types'

interface SingleChoiceQuestionProps {
  question: Question
}

export const SingleChoiceQuestion: React.FC<SingleChoiceQuestionProps> = ({
  question,
}) => {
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
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              className='space-y-2'
            >
              {question.options?.map(option => (
                <div key={option.value} className='flex items-center space-x-2'>
                  <RadioGroupItem
                    value={option.value}
                    id={`${question.id}-${option.value}`}
                  />
                  <Label
                    htmlFor={`${question.id}-${option.value}`}
                    className='font-normal cursor-pointer flex-1'
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
