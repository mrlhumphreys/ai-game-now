<script lang="ts">
  import InternationalDraughtsMatch from '#lib/international_draughts/Match.svelte';
</script>

<div id="content">
 <header>
   <h1>International Draughts</h1>
 </header>

 <main>
   <article class="match_container">
     <InternationalDraughtsMatch />
   </article>
 </main>
</div>

<style lang="scss">
  @use '#lib/styles/responsive_full_width.scss' as responsive-full-width;

  header {
    @include responsive-full-width.styles;

    h1 {
      font-size: 3em;
      font-weight: lighter;
      text-align: center;
      padding: 0.5em;
    }
  }

  main {
    @include responsive-full-width.styles;
  }
</style>

