interface ImageUploaderProps {
    onUpload: (file: File) => void;
}

export default function ImageUploader({ onUpload }: ImageUploaderProps) {
    return (
        <div>
            <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                        onUpload(e.target.files[0]);
                    }
                }}
            />
        </div>
    );
}
