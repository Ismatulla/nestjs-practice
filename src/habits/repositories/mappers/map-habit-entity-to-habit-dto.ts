import { HabitDto } from 'src/habits/dto/habit.dto';
import { HabitEntity } from '../entities/habit.entity';

export const mapHabitEntityToHabitDto = (entity: HabitEntity): HabitDto => {
  return {
    id: +entity.habitId,
    name: entity.name,
    description: entity.description,
  };
};
