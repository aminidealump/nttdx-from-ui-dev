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
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import type { Question } from '../types'

interface MultipleChoiceQuestionProps {
  question: Question
}

export const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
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
            <div className='space-y-2'>
              {question.options?.map(option => {
                const isChecked = field.value?.includes(option.value) || false
                const isExclusiveOption =
                  option.value === question.validation?.exclusiveOption
                const hasExclusiveSelected = field.value?.includes(
                  question.validation?.exclusiveOption || ''
                )
                const isDisabled = hasExclusiveSelected && !isExclusiveOption

                return (
                  <div
                    key={option.value}
                    className='flex items-center space-x-2'
                  >
                    <Checkbox
                      id={`${question.id}-${option.value}`}
                      checked={isChecked}
                      disabled={isDisabled}
                      onCheckedChange={checked => {
                        const currentValue = field.value || []
                        let newValue: string[]

                        if (checked) {
                          if (isExclusiveOption) {
                            // If exclusive option is selected, clear all others
                            newValue = [option.value]
                          } else {
                            // Add to selection, but remove exclusive option if present
                            newValue = [...currentValue, option.value].filter(
                              (v: string) =>
                                v !== question.validation?.exclusiveOption
                            )
                          }
                        } else {
                          // Remove from selection
                          newValue = currentValue.filter(
                            (v: string) => v !== option.value
                          )
                        }

                        field.onChange(newValue)
                      }}
                    />
                    <Label
                      htmlFor={`${question.id}-${option.value}`}
                      className={`font-normal cursor-pointer flex-1 ${
                        isDisabled ? 'opacity-50' : ''
                      }`}
                    >
                      {option.label}
                    </Label>
                  </div>
                )
              })}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
