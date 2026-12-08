---
Title: "AI Inference Explained: Prefill, Decode, and the KV Cache"
Slug: "/blog/ai-inference-prefill-decode-kv-cache-explained"
Meta Title: "AI Inference Explained: Prefill, Decode, and the KV Cache | Hardik Yadav"
Meta Description: "Learn how large language models serve requests, why time to first token differs from output speed, and what the KV cache changes."
Category: "Artificial Intelligence"
Tags: "AI Inference, LLM, KV Cache, GPU, Performance"
Author: "Hardik Yadav"
Featured Image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop"
---

Two AI assistants can use the same model and still feel very different. One starts replying immediately but types slowly. The other takes longer to start but streams fast. Understanding **prefill**, **decode**, and the **KV cache** gives you a way to describe and measure the difference.

## From text to tokens to output

A model server turns input text into tokens, then processes the prompt. This initial phase is **prefill**. It sets up the attention state for the prompt and helps produce the first output token. A long input can cost much more than a short one, even when both receive the same short answer.

During **decode**, the model generates new tokens one step at a time. Each next step depends on the output generated so far. The model can still use parallel work inside a step or across different requests; the dependency is across successive output positions for a request.

```text
Prompt text → tokenize → prefill → first token
                                      ↓
                        decode → decode → decode
                                      ↓
                              streamed answer
```

## What is the KV cache?

Attention uses keys and values derived from earlier tokens. The **KV cache** keeps those vectors so the system can reuse them rather than computing them again at every next-token step. It is not a cache of completed answers. Reusing the attention state does not guarantee two requests get the same response.

The trade-off is memory. Longer prompts and more simultaneous requests can enlarge the working set. Systems can use more efficient allocation, batching strategies, or supported cache representations, but none make memory usage disappear. Expanding concurrency without measuring can make the service feel slower for individual users.

## Measure what the user feels

- **Time to first token**: How long before output begins? Measuring only generation and ignoring the queue
- **Time per output token**: How quickly does the answer stream once started? Treating one short response as representative
- **End-to-end latency**: How long until the whole answer is available? Comparing responses of very different lengths
- **Throughput**: How much work can the service handle per second? Assuming greater aggregate throughput improves every request

For a web app, the time until the first visible text also includes application work, network latency and streaming behaviour. A fast model server does not help if your server or reverse proxy buffers the entire response before returning it.

## A small measurement exercise

Use your own local demo or your authorized inference service. Try one short prompt and one much longer prompt with the same requested answer length. Collect several runs of each. Record request start, first visible text, completion, and number of output tokens. Repeat separately under normal single-user and expected concurrent use. Compare the runs with and without a previously warmed cache if your service supports making that distinction.

A simple recommendation follows from the result: if the first token is slow, look at input length, queueing and prefill; if streaming starts quickly but feels sluggish, measure decode and transport. Don't guess that “we need a bigger GPU” until you know which timing is getting worse.

**Sources:** [NVIDIA Rubin architecture and AI inference](https://developer.nvidia.com/blog/inside-nvidia-rubin-gpu-architecture-powering-the-era-of-agentic-ai/) · [vLLM: PagedAttention paper](https://arxiv.org/abs/2309.06180)
