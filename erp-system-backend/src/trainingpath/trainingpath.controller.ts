import { 
  Controller, 
  Post, 
  Body, 
  Get, 
  UploadedFile, 
  UseInterceptors, 
  BadRequestException 
} from '@nestjs/common';
import { TrainingPathService } from './trainingpath.service';
import { TrainingPath } from './trainingpath/trainingPath.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('training-path')
export class TrainingPathController {
  constructor(private readonly trainingPathService: TrainingPathService) {}

  // Endpoint to create a new training path with file upload
  @Post('add')
  @UseInterceptors(
    FileInterceptor('trainingpathsyllabus', {
      storage: diskStorage({
        destination: './uploads', // Folder to save uploaded files
        filename: (req, file, callback) => {
          const fileExtName = extname(file.originalname); // Extract file extension
          const randomName = `${Date.now()}-${Math.round(Math.random() * 1e9)}`; // Generate unique file name
          callback(null, `${randomName}${fileExtName}`); // Save file with unique name
        },
      }),
      fileFilter: (req, file, callback) => {
        // Validate file type (allow only PDF, DOC, and DOCX)
        const allowedMimeTypes = [
          'application/pdf',            // PDF files
          'application/msword',         // DOC files
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // DOCX files
        ];
  
        if (allowedMimeTypes.includes(file.mimetype)) {
          callback(null, true);
        } else {
          callback(
            new BadRequestException('File upload failed. Only PDF, DOC, and DOCX files are allowed.'),
            false,
          );
        }
      },
    }),
  )
  async uploadSyllabus(
    @UploadedFile() file: Express.Multer.File,
    @Body() trainingPathData: Partial<TrainingPath>,
  ): Promise<TrainingPath> {
    // Check if file was uploaded successfully
    if (!file) {
      throw new BadRequestException('File upload failed. Only PDF, DOC, and DOCX files are allowed.');
    }
  
    // Save the file path to the trainingPathData object
    trainingPathData.trainingpathsyllabus = file.path;
  
    // Call the service to save the training path entity to the database
    return this.trainingPathService.create(trainingPathData);
  }
  
  // Endpoint to fetch all training paths
  @Get('all')
  async getTrainingPaths(): Promise<TrainingPath[]> {
    return this.trainingPathService.findAll();
  }

  // Endpoint to fetch all training path titles
  @Get('titles')
  async getTrainingPathTitles(): Promise<string[]> {
    return this.trainingPathService.getAllTitles();
  }

  // Endpoint to fetch all training path IDs
  @Get('ids')
  async getTrainingPathIds(): Promise<number[]> {
    return this.trainingPathService.getAllIds();
  }
}
