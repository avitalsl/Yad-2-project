import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CreateAddStepsService } from '../../services/create-add-steps.service';

@Component({
  selector: 'app-create-add-step5',
  templateUrl: './create-add-step5.component.html',
  styleUrls: ['./create-add-step5.component.scss']
})
export class CreateAddStep5Component {
  videosList: { name: string }[] = [];
  picsList: { name: string }[] = [];
  isDragging = false;

  constructor(
    private stepsService: CreateAddStepsService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const dropZone = document.querySelector('.drop-zone') as HTMLElement;

      if (dropZone) {
        dropZone.addEventListener("dragover", this.onDragOver.bind(this));
        dropZone.addEventListener("drop", this.onDrop.bind(this));
        dropZone.addEventListener("dragleave", this.onDragLeave.bind(this));
      }
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.isDragging) {
      this.isDragging = true;
      (event.target as HTMLElement).classList.add('drag-over');
    }
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    (event.target as HTMLElement).classList.remove('drag-over');
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    (event.target as HTMLElement).classList.remove('drag-over');

    if (event.dataTransfer?.files.length) {
      const newFiles = Array.from(event.dataTransfer.files);

      // const filteredFiles = newFiles.filter(file => 
      //   !list.some(existingFile => existingFile.name === file.name)
      // );

      // if (filteredFiles.length > 0) {
      //   type === 'video' ? this.videosList : this.picsList = [...list, ...filteredFiles];
      //   this.addFiles(filteredFiles, type);
      // }
      newFiles.forEach(file => {
        let fileType: 'video' | 'pic';

        if (file.type.startsWith("video")) {
          fileType = 'video';
        } else if (file.type.startsWith("image")) {
          fileType = 'pic';
        } else {
          console.warn(`⚠️ Unsupported file type: ${file.name}`);
          return; // Skip unsupported file types
        }

        this.addFiles([file], fileType);
      });
    }
  }

  onFileChange(event: Event, type: 'video' | 'pic') {
    this.addFiles(Array.from((event.target as HTMLInputElement).files || []), type);
  }

  addFiles(files: File[], type: 'video' | 'pic') {
    const filesList = type === 'video' ? this.videosList : this.picsList;
    for (let file of files) {
      if (!filesList.some(f => f.name === file.name)) {
        filesList.push({ name: file.name });
      }
    }
  }

  removeFile(index: number, type: 'video' | 'pic') {
    (type === 'video' ? this.videosList : this.picsList).splice(index, 1);
  }

  openNextStep() {
    this.stepsService.getNextStep();
  }

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }
}