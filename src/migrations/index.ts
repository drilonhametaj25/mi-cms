import * as migration_20260208_094425 from './20260208_094425';
import * as migration_20260208_105557 from './20260208_105557';
import * as migration_20260208_131051_add_blog_ecommerce_blocks from './20260208_131051_add_blog_ecommerce_blocks';
import * as migration_20260208_152709_add_ecommerce_module_final from './20260208_152709_add_ecommerce_module_final';
import * as migration_20260208_154431 from './20260208_154431';
import * as migration_20260208_160002 from './20260208_160002';
import * as migration_20260208_163854 from './20260208_163854';
import * as migration_20260208_173219_rename_productId_field from './20260208_173219_rename_productId_field';

export const migrations = [
  {
    up: migration_20260208_094425.up,
    down: migration_20260208_094425.down,
    name: '20260208_094425',
  },
  {
    up: migration_20260208_105557.up,
    down: migration_20260208_105557.down,
    name: '20260208_105557',
  },
  {
    up: migration_20260208_131051_add_blog_ecommerce_blocks.up,
    down: migration_20260208_131051_add_blog_ecommerce_blocks.down,
    name: '20260208_131051_add_blog_ecommerce_blocks',
  },
  {
    up: migration_20260208_152709_add_ecommerce_module_final.up,
    down: migration_20260208_152709_add_ecommerce_module_final.down,
    name: '20260208_152709_add_ecommerce_module_final',
  },
  {
    up: migration_20260208_154431.up,
    down: migration_20260208_154431.down,
    name: '20260208_154431',
  },
  {
    up: migration_20260208_160002.up,
    down: migration_20260208_160002.down,
    name: '20260208_160002',
  },
  {
    up: migration_20260208_163854.up,
    down: migration_20260208_163854.down,
    name: '20260208_163854',
  },
  {
    up: migration_20260208_173219_rename_productId_field.up,
    down: migration_20260208_173219_rename_productId_field.down,
    name: '20260208_173219_rename_productId_field'
  },
];
