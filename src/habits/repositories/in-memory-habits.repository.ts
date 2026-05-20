import { Injectable } from '@nestjs/common';
import { InMemoryDbService } from 'src/in-memory-db/in-memory-db.service';
import { HabitDto } from '../dto/habit.dto';
import { HabitEntity } from './entities/habit.entity';
import { mapHabitEntityToHabitDto } from './mappers/map-habit-entity-to-habit-dto';
export interface Habit {
  id: number;
  name: string;
}
@Injectable()
export class InMemoryHabitsRepository {
  constructor(private db: InMemoryDbService) {}
  updateHabit(id: number, input: Partial<HabitEntity>): HabitDto | undefined {
    const result = this.db.updateOneBy<HabitEntity>(
      'habits',
      { habitId: id },
      { ...input, habitId: id, updatedAt: new Date() },
    );
    if (!result) return undefined;

    return mapHabitEntityToHabitDto(result);
  }

  removeHabit(id: number): HabitDto | undefined {
    const result = this.db.deleteOneBy<HabitEntity>('habits', { habitId: id });
    if (!result) return undefined;
    return mapHabitEntityToHabitDto(result);
  }
  findAllHabits(query: { limit?: number; sortBy?: string }): HabitDto[] {
    return this.db
      .findAll<HabitEntity>('habits', query)
      .map((habitEntity) => mapHabitEntityToHabitDto(habitEntity));
  }

  findHabitById(id: number): HabitDto | undefined {
    const result = this.db.findOneBy<HabitEntity>('habits', { habitId: id });
    if (!result) return undefined;
    return mapHabitEntityToHabitDto(result);
  }
  createHabit(input: Omit<HabitEntity, 'habitId'>): HabitDto {
    const now = new Date();
    const newHabit: Omit<HabitEntity, 'id'> = {
      ...input,
      habitId: now.getTime(),
      createdAt: now,
      updatedAt: now,
    };

    const result = this.db.create<HabitEntity>('habits', newHabit);
    return mapHabitEntityToHabitDto(result);
  }
}
