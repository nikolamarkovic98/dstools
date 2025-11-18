<script lang="ts">
    import FileInput from "$lib/components/FileInput.svelte";

    /**
     * The uploaded file object.
     * @type {File | null}
     */
    export let file: File | null = null;
    
     async function uploadFile() {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/file-upload", {
                method: "POST",
                body: formData
            });

            if (!res.ok) {
                console.error("Upload failed:", res.status, await res.text());
                return;
            }

            const data = await res.json().catch(() => null);
            console.log("Upload successful:", data || "No JSON response");

        } catch (err) {
            console.error("Error uploading file:", err);
        }
    }
</script>

<h2>Select timeseries file:</h2>
<FileInput bind:file />
<button
    disabled={!file}
    on:click={uploadFile}
>Start</button>

<style>

button {
    width: 100%;
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    font-size: 1rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

button[disabled] {
    opacity: .2;
}

</style>