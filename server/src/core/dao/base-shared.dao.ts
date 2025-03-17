import { Injectable } from '@nestjs/common';
import { SharedBaseModel } from '../model/base-model';
import { BaseDAO } from './base-dao';


@Injectable()
export abstract class SharedDAO<TModel extends SharedBaseModel, TDTO> extends BaseDAO<TModel, TDTO> {
  // Methods remain the same
}