import { Module } from '@nestjs/common';
import { HabitsController } from './habits.controller';
import { HabitsService } from './habits.service';
import { InMemoryDbModule } from 'src/in-memory-db/in-memory-db.module';
import { InMemoryHabitsRepository } from './repositories/in-memory-habits.repository';

@Module({
  imports: [InMemoryDbModule],
  controllers: [HabitsController],
  providers: [HabitsService, InMemoryHabitsRepository],
})
export class HabitsModule {}
