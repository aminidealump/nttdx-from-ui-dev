import { z } from 'zod'
import type { Survey, Question } from '../types'

export const createQuestionSchema = (
  question: Question,
  formData?: Record<string, string | string[]>
): z.ZodSchema => {
  switch (question.type) {
    case 'single-choice':
      return createSingleChoiceSchema(question, formData)
    case 'multiple-choice':
      return createMultipleChoiceSchema(question, formData)
    case 'text':
      return createTextSchema(question)
    default:
      return z.any()
  }
}

const createSingleChoiceSchema = (
  question: Question,
  formData?: Record<string, string | string[]>
): z.ZodString => {
  let schema = z.string()

  if (question.required) {
    schema = schema.min(1, '選択してください')
  }

  if (question.validation?.conditionalRequired && formData) {
    const { condition, message } = question.validation.conditionalRequired
    const fieldValue = formData[condition.field]

    const shouldBeRequired =
      condition.operator === 'equals'
        ? fieldValue === condition.value
        : fieldValue !== condition.value

    if (shouldBeRequired) {
      schema = schema.min(1, message)
    }
  }

  return schema
}

const createMultipleChoiceSchema = (
  question: Question,
  formData?: Record<string, string | string[]>
): z.ZodArray<z.ZodString> => {
  let schema = z.array(z.string())

  if (question.required) {
    schema = schema.min(1, '少なくとも1つ選択してください')
  }

  if (question.validation?.conditionalRequired && formData) {
    const { condition, message } = question.validation.conditionalRequired
    const fieldValue = formData[condition.field]

    const shouldBeRequired =
      condition.operator === 'equals'
        ? fieldValue === condition.value
        : fieldValue !== condition.value

    if (shouldBeRequired) {
      schema = schema.min(1, message)
    }
  }

  if (question.validation?.exclusiveOption) {
    schema = schema.refine(
      values => {
        if (values.includes(question.validation!.exclusiveOption!)) {
          return values.length === 1
        }
        return true
      },
      {
        message:
          question.validation.messages?.exclusiveOption ||
          '他の選択肢と同時に選択できません',
      }
    )
  }

  return schema
}

const createTextSchema = (question: Question): z.ZodString => {
  let schema = z.string()

  if (question.required) {
    schema = schema.min(1, '入力してください')
  }

  if (question.validation?.minLength) {
    const message =
      question.validation.messages?.minLength ||
      `${question.validation.minLength}文字以上で入力してください`
    schema = schema.min(question.validation.minLength, message)
  }

  if (question.validation?.maxLength) {
    const message =
      question.validation.messages?.maxLength ||
      `${question.validation.maxLength}文字以内で入力してください`
    schema = schema.max(question.validation.maxLength, message)
  }

  return schema
}

export const createSurveySchema = (
  survey: Survey,
  formData?: Record<string, string | string[]>
): z.ZodObject<Record<string, z.ZodSchema>> => {
  const schemaShape: Record<string, z.ZodSchema> = {}

  survey.sections.forEach(section => {
    section.questions.forEach(question => {
      schemaShape[question.id] = createQuestionSchema(question, formData)
    })
  })

  return z.object(schemaShape)
}
