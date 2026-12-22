<script lang="ts">
  import type { JobFailure } from '$lib/types'

  let { failures, limit = 10 }: { failures?: JobFailure[]; limit?: number } = $props()
</script>

{#if failures?.length}
  <section class="grid gap-2 min-w-0" aria-label="Failed paths">
    <div class="border-b-2 border-primary pb-2">
      <h4 class="text-xs font-bold uppercase tracking-wide">Failed paths</h4>
    </div>
    <ul class="grid gap-3">
      {#each failures as failure (failure.path)}
        <li class="grid gap-0.5 min-w-0">
          <code class="wrap-anywhere">{failure.path}</code>
          <p class="text-sm text-destructive wrap-anywhere">{failure.reason || 'No reason is recorded. See the log.'}</p>
        </li>
      {/each}
    </ul>
    {#if failures.length >= limit}
      <p class="text-xs text-muted-foreground">Only the first {limit} are listed. The totals are under Progress.</p>
    {/if}
  </section>
{/if}
