import { Injectable } from '@nestjs/common';
import { InMemoryHabitsRepository } from './repositories/in-memory-habits.repository';
import { HabitDto } from './dto/habit.dto';

@Injectable()
export class HabitsService {
  constructor(private readonly habitsRepository: InMemoryHabitsRepository) {}

  createHabit(name: string): HabitDto {
    return this.habitsRepository.createHabit({
      id: crypto.randomUUID(),
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }
  remove(id: number): HabitDto | undefined {
    return this.habitsRepository.removeHabit(id);
  }

  update(id: number, updateInput): HabitDto | undefined {
    return this.habitsRepository.updateHabit(id, updateInput);
  }
  findAll(query: { limit?: number; sortBy?: string }): HabitDto[] {
    const limit = query.limit ?? 1;
    const sortBy = query.sortBy ?? 'name';
    return this.habitsRepository.findAllHabits({ limit, sortBy });
  }
  findOne(id: number): HabitDto | undefined {
    return this.habitsRepository.findHabitById(id);
  }
}
