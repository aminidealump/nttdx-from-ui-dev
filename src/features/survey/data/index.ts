import { Survey } from '../types'
import beforeSeminarData from './01_before_the_seminar.json'
import afterSeminarData from './02_after_the_seminar.json'
import lifeAndSleepSurvey1Data from './03_life_and_sleep_survey_1.json'
import lifeAndSleepSurvey2Data from './04_life_and_sleep_survey_2.json'

export const beforeSeminarSurvey: Survey = beforeSeminarData as Survey
export const afterSeminarSurvey: Survey = afterSeminarData as Survey
export const lifeAndSleepSurvey1: Survey = lifeAndSleepSurvey1Data as Survey
export const lifeAndSleepSurvey2: Survey = lifeAndSleepSurvey2Data as Survey

export const surveys: Record<string, Survey> = {
  before_seminar: beforeSeminarSurvey,
  after_seminar: afterSeminarSurvey,
  life_and_sleep_survey_1: lifeAndSleepSurvey1,
  life_and_sleep_survey_2: lifeAndSleepSurvey2,
}
