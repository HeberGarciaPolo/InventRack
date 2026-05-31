-- CreateEnum
CREATE TYPE "Estado" AS ENUM ('ACTIVO', 'INACTIVO');

-- AlterTable
ALTER TABLE "Categoria" ADD COLUMN     "estado" "Estado" NOT NULL DEFAULT 'ACTIVO';

-- AlterTable
ALTER TABLE "Producto" ADD COLUMN     "estado" "Estado" NOT NULL DEFAULT 'ACTIVO';

-- AlterTable
ALTER TABLE "Proveedor" ADD COLUMN     "estado" "Estado" NOT NULL DEFAULT 'ACTIVO';
