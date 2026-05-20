import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { StoreItemEntity } from './models/store-item.entity';

@Injectable()
export class InMemoryDbService {
  private store: Map<string, StoreItemEntity[]> = new Map();

  create<EntityModel extends StoreItemEntity>(entityName: string, input) {
    const newEntity = {
      id: randomUUID(),
      ...input,
    } as EntityModel;
    this.getEntitiesStoreByName<EntityModel>(entityName).push(input);
    return newEntity;
  }

  deleteOneBy<EntityModel extends StoreItemEntity>(
    entityName: string,
    filter: { [key: string]: any },
  ) {
    const entities = this.getEntitiesStoreByName<EntityModel>(entityName);
    const entityIndex = entities.findIndex((entity) => {
      return Object.keys(filter).every((key) => entity[key] === filter[key]);
    });

    if (entityIndex === -1) {
      return undefined;
    }

    const deletedEntity = entities[entityIndex];
    entities.splice(entityIndex, 1);
    return deletedEntity;
  }

  updateOneBy<EntityModel extends StoreItemEntity>(
    entityName: string,
    filter: { [key: string]: any },
    updateInput: Partial<EntityModel>,
  ): EntityModel | undefined {
    const entities = this.getEntitiesStoreByName<EntityModel>(entityName);
    const entityIndex = entities.findIndex((entity) => {
      return Object.keys(filter).every((key) => entity[key] === filter[key]);
    });

    if (entityIndex === -1) {
      return undefined;
    }

    const updatedEntity: EntityModel = {
      ...entities[entityIndex],
      ...updateInput,
    };
    entities[entityIndex] = updatedEntity;
    return updatedEntity;
  }

  findAll<EntityModel extends StoreItemEntity>(
    entityName: string,
    query: { limit?: number; sortBy?: string } = {},
  ): EntityModel[] {
    const { limit, sortBy } = query;
    const results = this.getEntitiesStoreByName<EntityModel>(entityName);

    if (sortBy) {
      results.sort((a, b) => {
        if (a[sortBy] < b[sortBy]) {
          return -1;
        }
        if (a[sortBy] > b[sortBy]) {
          return 1;
        }
        return 0;
      });
    }

    if (limit) {
      return results.slice(0, limit);
    }

    return results;
  }

  findOneBy<EntityModel extends StoreItemEntity>(
    entityName: string,
    filter: { [key: string]: any },
  ): EntityModel | undefined {
    const entities = this.getEntitiesStoreByName<EntityModel>(entityName);
    return entities.find((entity) =>
      Object.entries(filter).every(([key, value]) => entity[key] === value),
    );
  }
  private getEntitiesStoreByName<EntityModel extends StoreItemEntity>(
    entityName: string,
  ): EntityModel[] {
    // If the entity store does not exist, create it
    if (!this.store.has(entityName)) {
      this.store.set(entityName, []);
    }

    return this.store.get(entityName) as EntityModel[];
  }
}
