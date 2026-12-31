<script lang="ts">
   import type { PageProps } from './$types';

   let { data }: PageProps = $props();
</script>

<h1>{data.title}</h1>
<p>{data.description}</p>
<span>{data.discipline}</span>