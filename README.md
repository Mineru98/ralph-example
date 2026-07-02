# ralph-example

## 프로젝트 취지

`ralph-example`은 [ralph](https://github.com/snarktank/ralph) 프로젝트를 기반으로,
AI 코딩 에이전트가 PRD(제품 요구사항 문서)를 읽고 스스로 작업을 선택·구현·검증·기록하는
자율 반복 루프(Ralph Wiggum 루프)를 직접 실습하고 학습하기 위한 예제 저장소입니다.

AI 코딩 에이전트와 사람이 같은 저장소에서 협업할 때, 작업 흐름을 실전형으로 정리하고,
반복 가능한 실험과 학습 과정을 통해 문서화·실행 품질을 빠르게 높이는 것을 목표로 합니다.

### 핵심 목표

- 짧은 주기의 실험 사이클과 빠른 피드백을 만들기
- 동시 협업에서 생기는 전달 비용을 줄이고 의사결정 속도 높이기
- 문서, 실행 가이드, 코드 흐름을 연결해 산출물 품질을 안정적으로 개선하기

## 설치 방법

### Claude Code Marketplace로 설치하기

Claude Code에 Ralph marketplace를 추가합니다:

```
/plugin marketplace add snarktank/ralph
```

그다음 skill을 설치합니다:

```
/plugin install ralph-skills@ralph-marketplace
```
