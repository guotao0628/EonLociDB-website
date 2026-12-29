# Run from the extracted source snapshot: docker build -f Dockerfile -t eonloci-example .
FROM rust:1-bookworm AS build
WORKDIR /src
COPY . .
RUN cargo test --locked --offline --workspace && cargo build --release --locked --offline -p eonloci-cli
FROM debian:bookworm-slim
COPY --from=build /src/target/release/eonloci-cli /usr/local/bin/
COPY --from=build /src/LICENSE /src/NOTICE /usr/share/doc/eonloci/
USER 65534:65534
ENTRYPOINT ["eonloci-cli"]
CMD ["example"]
