<script lang="ts">
    /**
     * Title displayed above the file uploader.
     * @type {string}
     */
    export let title: string = 'Upload Time Series File';

    /**
     * The uploaded file object.
     * @type {File | null}
     */
    export let file: File | null = null;

    let fileInput: HTMLInputElement;

    /**
     * Handles when a file is selected.
     * Validates that the file type is CSV or JSON.
     *
     * @param {Event} e - The file input change event.
     */
    const handleFileChange = (e: Event): void => {
        const target = e.target as HTMLInputElement;
        file = target.files ? target.files[0] : null;

        const allowed = ["application/json", "text/csv"];

        if (file && !allowed.includes(file.type)) {
            alert("Only .csv and .json files are allowed");
            file = null;
        }
    };

    /**
     * Programmatically opens the hidden file dialog.
     */
    const openFileDialog = (): void => {
        fileInput.click();
    };

    /**
     * Removes selected file.
     */
    const removeFile = (): void => {
        file = null;
        if (fileInput) fileInput.value = "";
    };

    /**
     * Preview file content (JSON or CSV).
     */
    const previewFile = async (): Promise<void> => {
        if (!file) return;
        
        console.log(file)
        
        const text = await file.text();
        try {
            const json = JSON.parse(text);
            console.log("JSON:");
            console.log(json)
        } catch (err) {
            console.log("Raw:");
            console.log(text)
        }
    };
</script>

<div 
    class="file-input"
    class:selected={file}
>
    <label class="label">{title}</label>

    <div
        class="file-input__upload-box {file ? 'has-file' : ''}"
        on:click={openFileDialog}
    >
        {#if file}
            <button class="preview-btn" on:click|stopPropagation={previewFile}>
                🔍
            </button>
            <button class="remove-btn" on:click|stopPropagation={removeFile}>
                ✕
            </button>
        {/if}

        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#000"
            stroke-width="1.5"
            class="upload-icon"
        >
            <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 16.5v-9m0 0l3 3m-3-3l-3 3M6.75 19.5h10.5A2.25 2.25 0 0019.5 17.25V6.75A2.25 2.25 0 0017.25 4.5H6.75A2.25 2.25 0 004.5 6.75v10.5A2.25 2.25 0 006.75 19.5z"
            />
        </svg>

        {#if !file}
            <p class="file-input__up-file-label">Upload file</p>
        {:else}
            <p class="file-input__file-label">{file.name}</p>
        {/if}
    </div>

    <input
        bind:this={fileInput}
        type="file"
        accept=".csv, .json"
        on:change={handleFileChange}
        style="display: none;"
    />
</div>

<style>
    :root {
        --border-color: #666;
        --border-hover-color: #999;
        --bg-hover: #1a1a1a;
        --selected-border-color: green;
        --selected-bg: rgba(0, 255, 0, 0.1);
        --text-color: #fff;
    }

    * {
        text-align: center;
    }

    p {
        margin: 0;
    }

    .file-input {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        font-family: sans-serif;
    }

    .file-input.selected .file-input__upload-box svg path {
        stroke: green;
    }

    .label {
        font-size: 1rem;
        font-weight: 600;
    }

    .file-input__upload-box {
        position: relative;
        border: 2px dashed var(--border-color);
        padding: 1.5rem;
        border-radius: 12px;
        text-align: center;
        cursor: pointer;
        transition: 0.2s ease;
    }

    .file-input__upload-box:hover {
        border-color: var(--border-hover-color);
        background: var(--bg-hover);
    }

    .file-input__upload-box:hover .file-input__up-file-label {
        color: #fff;
    }

    .file-input__upload-box:hover svg path {
        stroke: #fff;
    }

    .file-input__upload-box.has-file {
        border-color: var(--selected-border-color);
        background: var(--selected-bg);
    }

    .upload-icon {
        width: 40px;
        height: 40px;
        margin-bottom: 0.5rem;
        opacity: 0.8;
    }

    .file-input__file-label {
        color: green;
    }

    .remove-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        background: red;
        color: white;
        border: none;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 14px;
        line-height: 24px;
        padding: 0;
    }
.preview-btn {
        position: absolute;
        top: 8px;
        right: 40px;
        background: #444;
        color: white;
        border: none;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 14px;
        line-height: 24px;
        padding: 0;
    }

</style>
