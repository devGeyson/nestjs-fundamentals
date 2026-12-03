import { SetMetadata } from '@nestjs/common';
import { VALIDATE_RESOURCES_IDS_KEY } from '../../../consts.js';

export const ValidadeResourcesIds = (...args: string[]) =>
  SetMetadata(VALIDATE_RESOURCES_IDS_KEY, args)
