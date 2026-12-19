<script lang="ts">
  let isDragging = false;

  function handleDragOver(event: DragEvent): void {
    event.preventDefault();
    isDragging = true;
  }

  function handleDragLeave(event: DragEvent): void {
    const root = event.currentTarget as HTMLElement;
    const nextTarget = event.relatedTarget as Node | null;

    if (!nextTarget || !root.contains(nextTarget)) {
      isDragging = false;
    }
  }

  function handleDrop(event: DragEvent): void {
    event.preventDefault();
    isDragging = false;

    const files = Array.from(event.dataTransfer?.files ?? []);
    const paths = window.api.getDroppedFilePaths(files);

    console.log(paths);

    if (paths.length > 0) {
      console.log('Dropped image paths:', paths);
    }
  }
</script>

<div
  class="app-root"
  class:dragging={isDragging}
  ondragover={handleDragOver}
  ondragleave={handleDragLeave}
  ondrop={handleDrop}
>
  <div>Page</div>
</div>

<style>
  .app-root {
    min-height: 100vh;
  }

  .app-root.dragging {
    outline: 2px dashed #3182ce;
    outline-offset: 8px;
  }
</style>
