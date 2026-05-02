import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CreateAddStepsService } from '../../services/create-add-steps.service';
import { Ad } from '../../../../models/ad.model';
import { AdsService } from '../../../../core/services/ads.service';

@Component({
    selector: 'app-step5',
    templateUrl: './step5.component.html',
    styleUrls: ['./step5.component.scss'],
    standalone: false
})
export class Step5Component implements OnInit {
  videosList: { name: string; dataUrl?: string }[] = [];
  picsList: { name: string; dataUrl?: string }[] = [];
  isDragging = false;

  constructor(
    public stepsService: CreateAddStepsService,
    private adsService: AdsService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const dropZone = document.querySelector('.drop-zone') as HTMLElement;

      if (dropZone) {
        dropZone.addEventListener('dragover', this.onDragOver.bind(this));
        dropZone.addEventListener('drop', this.onDrop.bind(this));
        dropZone.addEventListener('dragleave', this.onDragLeave.bind(this));
      }
    }
    if (this.adsService.getAdImages().length > 0) {
      console.log(this.adsService.getAdImages());
      this.picsList = this.adsService.getAdImages().map((image) => ({ name: image }));
    }
    if (this.adsService.getAdVideos().length > 0) {
      this.videosList = this.adsService.getAdVideos().map((video) => ({ name: video }));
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
      newFiles.forEach((file) => {
        let fileType: 'video' | 'pic';

        if (file.type.startsWith('video')) {
          fileType = 'video';
        } else if (file.type.startsWith('image')) {
          fileType = 'pic';
        } else {
          console.warn(`⚠️ Unsupported file type: ${file.name}`);
          return;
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

    for (const file of files) {
      if (!filesList.some((f) => f.name === file.name)) {
        // Create a placeholder with the file name
        const fileItem = { name: file.name };
        filesList.push(fileItem);

        // Convert the file to a data URL
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          const dataUrl = e.target?.result as string;
          // Find the file item we just added and update it with the data URL
          const index = filesList.findIndex((f) => f.name === file.name);
          if (index !== -1) {
            filesList[index].dataUrl = dataUrl;
          }
        };
        reader.readAsDataURL(file);
      }
    }
  }

  removeFile(index: number, type: 'video' | 'pic') {
    (type === 'video' ? this.videosList : this.picsList).splice(index, 1);
  }

  handleSubmit(event: Event) {
    event.preventDefault();

    // Log the current step before proceeding
    console.log('Current step before navigation:', this.stepsService.getCurrentOpenedStep());

    const adData: Partial<Ad> = {
      // Use data URLs for images and videos instead of just file names
      images: this.picsList.map((pic) => pic.dataUrl || pic.name),
      videos: this.videosList.map((video) => video.dataUrl || video.name),
    };
    console.log('Step 5 data being saved:', adData);

    this.adsService.updateNewAd(adData);

    // Steps are zero-indexed, so Step 6 is at index 5
    console.log('Explicitly navigating to step 6 (index 5)');
    this.stepsService.setCurrentOpenedStep(5);
    console.log('Current step after navigation:', this.stepsService.getCurrentOpenedStep());
  }

  openPreviousStep() {
    this.stepsService.getPreviousStep();
  }
}
