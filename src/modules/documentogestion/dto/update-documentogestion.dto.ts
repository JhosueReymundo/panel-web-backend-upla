import { PartialType } from '@nestjs/mapped-types';
import { CreateDocumentogestionDto } from './create-documentogestion.dto';

export class UpdateDocumentogestionDto extends PartialType(CreateDocumentogestionDto) {}
