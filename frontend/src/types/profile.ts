export interface ProfileFormData extends FormData {
    profilePic?: string | Blob;
    fullName?: string;
    username?: string;
}

export interface ImageUploadEvent extends Event {
    target: HTMLInputElement & {
        files: FileList;
    };
}