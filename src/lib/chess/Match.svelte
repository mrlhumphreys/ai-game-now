<script lang="ts">
  import { browser } from '$app/env';
  import { PUBLIC_AI_SERVICE_URL } from '$app/env/public';

  import type Match from '#lib/chess/interfaces/Match';
  import type Move from '#lib/chess/interfaces/Move';
  import type Player from '#lib/chess/interfaces/Player';

  import AiService from '#lib/services/AiService';
  import exists from '#lib/utils/exists';
  import tossCoin from '#lib/utils/tossCoin';

  import buildMatchAttributes from '#lib/chess/logic/buildMatchAttributes';
  import {
    touchSquare as matchTouchSquare,
    touchPromotionPiece as matchTouchPromotionPiece,
    gameOver
  } from '#lib/chess/logic/match';
  import piecesWithContext from '#lib/chess/logic/piecesWithContext';

  import MatchBar from '#lib/shared/MatchBar.svelte';
  import Notification from '#lib/shared/Notification.svelte';
  import PieceImage from '#lib/chess/PieceImage.svelte';
  import PromotionSelect from '#lib/chess/PromotionSelect.svelte';
  import ResetControl from '#lib/shared/ResetControl.svelte';
  import SquareControl from '#lib/chess/SquareControl.svelte';

  export let matchState: Match = getInitialMatchState();
  export let playerNumber: number = getPlayerNumber(matchState);
  export let aiPlayerNumber: number = getAiPlayerNumber(matchState);

  $: matchState;
  $: notification = matchState.notification;
  $: promotion = matchState.promotion;
  $: pieces = piecesWithContext(matchState.gameState);

  // state
  function saveState(state: Match): boolean {
    matchState = state;
    if (browser) {
      let data = JSON.stringify(state);
      window.localStorage.setItem('chess', data);
    }
    return true;
  };

  function getState(): Match | null {
    if (browser) {
      let data = window.localStorage.getItem('chess');
      if (data !== null) {
        return JSON.parse(data);
      } else {
        return null;
      }
    } else {
      return null;
    }
  }

  // getters
  function getPlayerNumber(state: Match): number {
    let player = state.players.find((p: Player) => { return p.name === "Player" });
    if (player !== undefined) {
      return player.playerNumber;
    } else {
      return 1;
    }
  };

  function getAiPlayerNumber(state: Match): number {
    let player = state.players.find((p: Player) => { return p.name === "Computer" });
    if (player !== undefined) {
      return player.playerNumber;
    } else {
      return 2;
    }
  };

  function getInitialMatchState(): Match {
    let state = getState();

    if (state !== null) {
      return state;
    } else {
      return buildMatchAttributes();
    }
  };

  // initializers 
  function initializeAiTurn(): boolean {
    if (aiPlayerNumber === 1) {
      setTimeout(aiTurn, 2000);
    }
    return true;
  };

  initializeAiTurn();

  // ai action functions
  function aiMove(move: Move): boolean {
    matchTouchSquare(matchState, aiPlayerNumber, move.fromId);
    matchTouchSquare(matchState, aiPlayerNumber, move.toId);
    if (move.promotionPieceType !== null) {
      matchTouchPromotionPiece(matchState, aiPlayerNumber, move.promotionPieceType);
    }

    return saveState(matchState);
  };

  function aiTurn(): boolean {
    let aiService = new AiService(PUBLIC_AI_SERVICE_URL);
    let game = 'chess';
    aiService.postMove(game, matchState.gameState, (move: Move): boolean => {
      if (exists(move)) {
        let func = () => aiMove(move);
        setTimeout(func, 1500);
        return true;
      } else {
        return false;
      }
    }, (_: any): boolean => {
      if (browser) {
        alert("Something went wrong. Please try again later.");
      }
      return true;
    });
    return true;
  };

  // user action functions
  function touchSquare(squareId: string): boolean {
    matchTouchSquare(matchState, playerNumber, squareId);

    saveState(matchState);

    let lastActionKind = matchState.lastAction != null && matchState.lastAction.kind

    if (lastActionKind === 'move' && !gameOver(matchState)) {
      aiTurn();
    }

    return true;
  };

  function touchPromotionPiece(pieceType: string): boolean {
    matchTouchPromotionPiece(matchState, playerNumber, pieceType);

    saveState(matchState);

    let lastActionKind = matchState.lastAction !== null && matchState.lastAction.kind

    if (lastActionKind === 'move' && !gameOver(matchState)) {
      aiTurn();
    }

    return true;
  }

  function touchReset(): boolean {
    let state = buildMatchAttributes();
    playerNumber = getPlayerNumber(state);
    aiPlayerNumber = getAiPlayerNumber(state);
    saveState(state);
    initializeAiTurn();
    return true;
  };
</script>

<div class="match chess_match">
  <div class="chess_board">
    {#each pieces as piece (piece.id)}
      <PieceImage piece={piece.piece} square={piece.square} pov={playerNumber} />
    {/each}
    {#each matchState.gameState.squares as square (square.id)}
      <SquareControl square={square} touchSquare={touchSquare} pov={playerNumber} />
    {/each}
    <PromotionSelect touchPromotionPiece={touchPromotionPiece} display={promotion} />
  </div>
  <Notification notification={notification} />
  <MatchBar>
    <ResetControl touchReset={touchReset} />
  </MatchBar>
</div>

<style lang="scss">
  @use '#lib/styles/match.scss' as match;

  .chess_match {
    @media only screen and (max-device-width: 480px) {
      width: 100%;
    }

    @media only screen and (min-device-width: 481px) {
      width: 620px;
    }
  }

  .chess_board {
    @media only screen and (max-device-width: 480px) {
      height: 100vw;
    }

    @media only screen and (min-device-width: 481px) {
      height: 620px;
    }

    & {
      width: 100%;
      cursor: pointer;
      background-size: 100% 100%;
      background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2ZXJzaW9uPSIxLjEiIGhlaWdodD0iODAwIiB3aWR0aD0iODAwIj4KICA8ZGVmcz4KICAgIDxnIGlkPSJkYXJrX3NxdWFyZSI+CiAgICAgIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjNjA2MDYwIiAvPgogICAgPC9nPgoKICAgIDxnIGlkPSJvZGRfcm93Ij4KICAgICAgPHVzZSB4PSIxMDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSIzMDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSI1MDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSI3MDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgIDwvZz4KCiAgICA8ZyBpZD0iZXZlbl9yb3ciPgogICAgICA8dXNlIHg9IjAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSIyMDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSI0MDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgICAgPHVzZSB4PSI2MDAiIHk9IjAiIHhsaW5rOmhyZWY9IiNkYXJrX3NxdWFyZSIgLz4KICAgIDwvZz4KICA8L2RlZnM+CgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiICBmaWxsPSIjZDBkMGQwIiAvPgoKICA8dXNlIHg9IjAiIHk9IjAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPgogIDx1c2UgeD0iMCIgeT0iMTAwIiB4bGluazpocmVmPSIjZXZlbl9yb3ciIC8+CiAgPHVzZSB4PSIwIiB5PSIyMDAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPgogIDx1c2UgeD0iMCIgeT0iMzAwIiB4bGluazpocmVmPSIjZXZlbl9yb3ciIC8+CiAgPHVzZSB4PSIwIiB5PSI0MDAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPgogIDx1c2UgeD0iMCIgeT0iNTAwIiB4bGluazpocmVmPSIjZXZlbl9yb3ciIC8+CiAgPHVzZSB4PSIwIiB5PSI2MDAiIHhsaW5rOmhyZWY9IiNvZGRfcm93IiAvPgogIDx1c2UgeD0iMCIgeT0iNzAwIiB4bGluazpocmVmPSIjZXZlbl9yb3ciIC8+Cjwvc3ZnPgoK);
      position: relative;
    }
  }
</style>

