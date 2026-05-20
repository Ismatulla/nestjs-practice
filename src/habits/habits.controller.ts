import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { HabitsService } from './habits.service';
import { HabitDto } from './dto/habit.dto';
@Controller('habits')
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Get()
  findAll(
    @Query('limit') limit: string,
    @Query('sortBy') sortBy: string,
  ): HabitDto[] | Promise<HabitDto[]> {
    const limits = limit ? +limit : undefined;
    return this.habitsService.findAll({ limit: limits, sortBy });
  }
  @Get(':id')
  findOne(@Param('id') id: number): HabitDto | undefined {
    const habits = this.habitsService.findOne(+id);
    if (!habits) {
      throw new NotFoundException(`Habit with id ${id} not found`);
    }
    return this.habitsService.findOne(+id);
  }
  @Post()
  create(@Body() habitInput): HabitDto | Promise<HabitDto> {
    console.log('habitInput', habitInput);
    return this.habitsService.createHabit(habitInput);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() input): HabitDto | Promise<HabitDto> {
    console.log('update input', input);
    const habit = this.habitsService.update(+id, input);
    if (!habit) {
      throw new NotFoundException(`Habit with id ${id} not found`);
    }

    return habit;
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  remove(@Param('id') id: string) {
    const habit = this.habitsService.remove(+id);
    if (!habit) {
      throw new NotFoundException(`Habit with id ${id} not found`);
    }
  }
}
